const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://verifmoteur.com";
const normalizedDomain = rawSiteUrl.replace(/\/+$/, "");

export const SITE_CONFIG = {
  name: "VerifMoteur",
  tagline: "Comparatifs techniques de diagnostic auto OBD2 et entretien batterie",
  domain: normalizedDomain,
  productionDomain: "https://verifmoteur.com",
  email: "contact@verifmoteur.com",
  locale: "fr_FR",
  language: "fr",
  publishedYear: 2026,
  lastGlobalUpdate: "2026-12-22",
  amazonTag: "verifmoteur-21",
  gscVerificationId: "",
  author: {
    name: "Nolwen Albanesi",
    initials: "NA",
    role: "Éditeur indépendant (EI) — VerifMoteur",
    bio: "Éditeur indépendant de VerifMoteur (EI, SIRET 991 351 032 00024). J'analyse les fiches techniques constructeurs, compatibilités véhicules (passerelles SGW, protocoles EOBD, calculateurs couverts) et coûts d'abonnement réels pour aider les automobilistes à choisir un outil de diagnostic ou d'entretien batterie sans erreur.",
  },
  affiliateDisclosure:
    "En tant que Partenaire Amazon, VerifMoteur réalise un bénéfice sur les achats remplissant les conditions requises.",
  budgetDisclaimer: "Budget indicatif — voir le prix exact sur Amazon.fr",
  availabilityNotice:
    "Consulter le prix, la disponibilité et la livraison sur Amazon.fr",
  ogImage: "/images/og-default.jpg",
} as const;
