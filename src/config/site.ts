const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://verifmoteur.com";
const normalizedDomain = rawSiteUrl.replace(/\/+$/, "");

export const SITE_CONFIG = {
  name: "VerifMoteur",
  tagline: "Comparatifs techniques de diagnostic auto OBD2 et entretien batterie",
  domain: normalizedDomain,
  productionDomain: "https://verifmoteur.com",
  email: "contact.nacoaching@gmail.com",
  locale: "fr_FR",
  language: "fr",
  publishedYear: 2026,
  lastGlobalUpdate: "2026-12-14",
  amazonTag: "verifmoteur-21",
  gscVerificationId: "",
  author: {
    name: "Julien Moreau",
    initials: "JM",
    role: "Rédacteur technique — Diagnostic auto OBD2 & équipement de garage",
    bio: "Spécialisé dans l'analyse des outils de diagnostic OBD2, boosters et chargeurs de batterie, Julien Moreau compare les fiches techniques constructeurs, compatibilités véhicules (passerelle SGW, protocoles EOBD) et coûts d'abonnement réels pour aider les automobilistes à s'équiper sans erreur.",
  },
  affiliateDisclosure:
    "En tant que Partenaire Amazon, VerifMoteur réalise un bénéfice sur les achats remplissant les conditions requises.",
  budgetDisclaimer: "Budget indicatif — voir le prix exact sur Amazon.fr",
  availabilityNotice:
    "Consulter le prix, la disponibilité et la livraison sur Amazon.fr",
  ogImage: "/images/og-default.jpg",
} as const;
