import fs from "node:fs";
import path from "node:path";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://verifmoteur.com").replace(/\/+$/, "");
const INDEXNOW_KEY = process.env.INDEXNOW_KEY || "";

if (!INDEXNOW_KEY) {
  console.log("Définissez INDEXNOW_KEY pour soumettre les URLs à Bing / IndexNow après déploiement.");
  process.exit(0);
}

const sitemapPath = path.join(process.cwd(), "out", "sitemap.xml");
const xml = fs.readFileSync(sitemapPath, "utf8");
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const host = new URL(SITE_URL).host;
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host,
    key: INDEXNOW_KEY,
    keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
    urlList,
  }),
});

console.log(`IndexNow status: ${res.status} (${urlList.length} URLs soumises)`);
