import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "out");
const FORBIDDEN_DOMAINS = [
  "coin-creatif.com",
  "tonideecadeau.com",
  "grain-et-tasse.com",
  "teletravail-confort.com",
  "lecoindelair.com",
  "lecoindusommeil.com",
  "hydraclair.com",
];

const errors = [];

function walkHtml(dir, list = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkHtml(full, list);
    } else if (entry.name.endsWith(".html")) {
      list.push(full);
    }
  }
  return list;
}

function stripNextFlight(html) {
  return html.replace(/<script>self\.__next_f\.push\([\s\S]*?<\/script>/g, "");
}

function htmlFileToRoute(filePath) {
  const rel = path.relative(OUT_DIR, filePath).replace(/\\/g, "/");
  if (rel === "index.html") return "/";
  if (rel === "404.html") return "/404";
  if (rel.endsWith("/index.html")) return "/" + rel.slice(0, -"/index.html".length);
  if (rel.endsWith(".html")) return "/" + rel.slice(0, -".html".length);
  return "/" + rel;
}

if (!fs.existsSync(OUT_DIR)) {
  console.error("ERREUR: dossier out/ introuvable. Lancez npm run build d'abord.");
  process.exit(1);
}

const htmlFiles = walkHtml(OUT_DIR);
const routesSet = new Set(htmlFiles.map(htmlFileToRoute));
const seenTitles = new Map();
const seenDescs = new Map();
const seenH1s = new Map();
const inboundCounts = new Map();

for (const file of htmlFiles) {
  const route = htmlFileToRoute(file);
  const rawHtml = fs.readFileSync(file, "utf8");
  const cleanHtml = stripNextFlight(rawHtml);

  // 1. Étanchéité anti-PBN
  for (const dom of FORBIDDEN_DOMAINS) {
    if (cleanHtml.includes(dom)) {
      errors.push(`[PBN] ${route}: mention interdite de ${dom}`);
    }
  }

  // 2. Marqueur [CHECK]
  if (cleanHtml.includes("[CHECK]")) {
    errors.push(`[CHECK] ${route}: marqueur [CHECK] présent dans le HTML`);
  }

  // 3. Conformité Amazon stricte
  if (/AggregateRating|"@type":"Offer"|"offers":/i.test(cleanHtml)) {
    errors.push(`[AMAZON-LD] ${route}: AggregateRating ou offers détecté`);
  }
  const textOnly = cleanHtml
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ");

  if (/\d+[.,]\d{2}\s*€/.test(textOnly)) {
    errors.push(`[AMAZON-PRICE] ${route}: prix décimal détecté`);
  }
  if (/\b\d([.,]\d)?\s*\/\s*5\b/.test(textOnly)) {
    errors.push(`[AMAZON-RATING] ${route}: note /5 détectée`);
  }
  if (/\b(en stock|livraison rapide|livraison gratuite|retour sous 30 jours|Amazon Prime)\b/i.test(textOnly)) {
    errors.push(`[AMAZON-STOCK] ${route}: promesse statique de stock/livraison/Prime détectée`);
  }

  // 4. Liens sortants Amazon rel + target
  const linkRegex = /<a\s+([^>]*?)href="([^"]+)"([^>]*?)>/gi;
  let m;
  while ((m = linkRegex.exec(cleanHtml)) !== null) {
    const attrs = `${m[1]} ${m[3]}`;
    const href = m[2];
    if (/amazon\.fr|link\.amazon|amzn\.to/i.test(href)) {
      if (!/target="_blank"/i.test(attrs)) {
        errors.push(`[AMAZON-LINK] ${route}: target="_blank" manquant sur ${href}`);
      }
      const relMatch = attrs.match(/rel="([^"]+)"/i);
      const relVal = relMatch ? relMatch[1] : "";
      for (const req of ["nofollow", "sponsored", "noopener", "noreferrer"]) {
        if (!relVal.includes(req)) {
          errors.push(`[AMAZON-REL] ${route}: rel="${req}" manquant sur ${href}`);
        }
      }
    } else if (href.startsWith("/") && !href.startsWith("//") && !href.startsWith("/images/")) {
      const cleanHref = href.split("#")[0];
      if (cleanHref.includes("?utm") || cleanHref.includes("?page")) {
        errors.push(`[DIRTY-LINK] ${route}: lien interne sale ${href}`);
      }
      if (route !== "/404") {
        if (!routesSet.has(cleanHref)) {
          errors.push(`[BROKEN-LINK] ${route}: lien interne cassé vers ${cleanHref}`);
        }
        if (/rel="[^"]*nofollow/i.test(attrs)) {
          errors.push(`[NOFOLLOW-INTERNAL] ${route}: rel="nofollow" sur lien interne ${cleanHref}`);
        }
        inboundCounts.set(cleanHref, (inboundCounts.get(cleanHref) || 0) + 1);
      }
    }
  }

  // 5. Meta keywords interdit
  if (/<meta\s+[^>]*name="keywords"/i.test(cleanHtml)) {
    errors.push(`[META] ${route}: <meta name="keywords"> présent`);
  }

  if (route === "/404" || route === "/_not-found") continue;

  // 6. Canonical
  const canonMatch = cleanHtml.match(/<link\s+[^>]*rel="canonical"[^>]*href="([^"]+)"/i);
  if (!canonMatch) {
    errors.push(`[CANONICAL] ${route}: balise canonical manquante`);
  } else if (route === "/" && !canonMatch[1].endsWith("/")) {
    errors.push(`[CANONICAL] /: la canonique d'accueil doit finir par / (${canonMatch[1]})`);
  }

  // 7. Unicité title, description, h1
  const titleMatch = cleanHtml.match(/<title>([^<]+)<\/title>/i);
  if (titleMatch) {
    const t = titleMatch[1].trim();
    if (seenTitles.has(t)) {
      errors.push(`[DUP-TITLE] ${route} et ${seenTitles.get(t)} partagent le title "${t}"`);
    } else {
      seenTitles.set(t, route);
    }
  } else {
    errors.push(`[TITLE] ${route}: balise <title> manquante`);
  }

  const descMatch = cleanHtml.match(/<meta\s+[^>]*name="description"[^>]*content="([^"]+)"/i);
  if (descMatch) {
    const d = descMatch[1].trim();
    if (seenDescs.has(d)) {
      errors.push(`[DUP-DESC] ${route} et ${seenDescs.get(d)} partagent la même meta description`);
    } else {
      seenDescs.set(d, route);
    }
  }

  const h1Matches = [...cleanHtml.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)];
  if (h1Matches.length !== 1) {
    errors.push(`[H1] ${route}: ${h1Matches.length} balises <h1> (attendu: 1)`);
  } else {
    const h1Text = h1Matches[0][1].replace(/<[^>]+>/g, "").trim();
    if (seenH1s.has(h1Text)) {
      errors.push(`[DUP-H1] ${route} et ${seenH1s.get(h1Text)} partagent le H1 "${h1Text}"`);
    } else {
      seenH1s.set(h1Text, route);
    }
  }

  // 8. Hiérarchie Hn sans saut
  const headingLevels = [...cleanHtml.matchAll(/<h([1-6])\b/gi)].map((x) => Number(x[1]));
  for (let i = 1; i < headingLevels.length; i++) {
    if (headingLevels[i] > headingLevels[i - 1] + 1) {
      errors.push(
        `[HN-SKIP] ${route}: saut de hiérarchie H${headingLevels[i - 1]} -> H${headingLevels[i]}`
      );
      break;
    }
  }

  // 9. Author Person sur les guides
  if (route.startsWith("/guides/")) {
    if (!/"author":\{"@type":"Person"/.test(cleanHtml)) {
      errors.push(`[AUTHOR] ${route}: schema author Person manquant`);
    }
  }
}

// 10. Vérification maillage interne (>= 3 liens entrants vers chaque page stratégique)
const strategicPages = [
  "/selecteur-valise-obd2",
  "/categorie/valises-obd2-ecran",
  "/categorie/boitiers-obd2-bluetooth",
  "/categorie/boosters-batterie",
  "/categorie/chargeurs-batterie",
  "/categorie/compresseurs-testeurs",
  "/guides/meilleure-valise-diagnostic-obd2-francais",
  "/guides/valise-diagnostic-peugeot-citroen-stellantis-sgw",
  "/guides/valise-diagnostic-regeneration-fap",
  "/guides/meilleur-boitier-obd2-bluetooth-smartphone",
  "/guides/valise-obd2-bluetooth-vs-ecran-autonome",
  "/guides/klavkarr-210-vs-topdon-topscan-lite",
  "/guides/meilleur-booster-batterie-voiture-diesel",
  "/guides/chargeur-mainteneur-batterie-ctek-vs-noco",
  "/guides/meilleur-compresseur-pneu-portable-sans-fil",
  "/guides/voyant-moteur-allume-codes-defauts-obd2",
];

for (const page of strategicPages) {
  const count = inboundCounts.get(page) || 0;
  if (count < 3) {
    errors.push(`[INBOUND] ${page}: seulement ${count} liens internes entrants (min: 3)`);
  }
}

// 11. Sitemap et llms.txt
const sitemapPath = path.join(OUT_DIR, "sitemap.xml");
if (!fs.existsSync(sitemapPath)) {
  errors.push("[SITEMAP] out/sitemap.xml manquant");
}
const llmsPath = path.join(OUT_DIR, "llms.txt");
if (!fs.existsSync(llmsPath)) {
  errors.push("[LLMS] out/llms.txt manquant");
} else if (fs.statSync(llmsPath).size > 15 * 1024) {
  errors.push("[LLMS] out/llms.txt dépasse 15 Ko");
}

// 12. Unicité de seo-plan.csv
const seoPlanPath = path.join(ROOT, "seo-plan.csv");
if (fs.existsSync(seoPlanPath)) {
  const lines = fs.readFileSync(seoPlanPath, "utf8").trim().split("\n").slice(1);
  const urls = new Set();
  const kws = new Set();
  for (const line of lines) {
    const cols = line.split(",");
    const u = cols[0];
    const kw = cols[4];
    if (urls.has(u)) errors.push(`[SEO-PLAN] URL dupliquée: ${u}`);
    urls.add(u);
    if (kws.has(kw)) errors.push(`[SEO-PLAN] Mot-clé principal dupliqué: ${kw}`);
    kws.add(kw);
  }
}

if (errors.length > 0) {
  console.error(`\n❌ AUDIT ÉCHOUÉ (${errors.length} erreur(s)):\n`);
  for (const err of errors) console.error(" - " + err);
  process.exit(1);
} else {
  console.log(`\n✅ AUDIT CONFORMITÉ & SEO RÉUSSI (${htmlFiles.length} pages HTML vérifiées, 0 erreur) !`);
}
