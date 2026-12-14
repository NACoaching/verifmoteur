import type { CategoryInfo, CategorySlug } from "@/types";

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: "valises-obd2-ecran",
    name: "Valises OBD2 autonomes avec écran",
    shortTitle: "Valises OBD2 écran",
    metaTitle: "Valises OBD2 avec écran : comparatif technique 2026",
    metaDescription:
      "Comparatif des valises de diagnostic OBD2 autonomes en français : lecture moteur, ABS, Airbag, resets et compatibilité véhicules récents.",
    heroIntro:
      "Conçues pour fonctionner sans smartphone ni ordinateur, les valises OBD2 à écran intégré se branchent directement sur la prise diagnostic du véhicule. Ce rayon compare trois niveaux d'équipement : du lecteur de codes moteur simple à la tablette bidirectionnelle multi-systèmes.",
    image: "/images/autel-maxicom-mk808s.webp",
    imageAlt: "Tablette de diagnostic automobile OBD2 avec écran sur un établi d'atelier",
    filterLabel: "Niveau d'usage",
    filterOptions: [
      { value: "all", label: "Tous les modèles" },
      { value: "lecteur-moteur", label: "Lecture moteur simple" },
      { value: "4-systemes", label: "4 systèmes + resets" },
      { value: "bidirectionnel", label: "Bidirectionnel / 28+ services" },
    ],
    buyingGuideTitle: "Comment choisir une valise OBD2 autonome avec écran ?",
    buyingCriteria: [
      {
        title: "Nombre de calculateurs couverts",
        detail:
          "Un lecteur d'entrée de gamme n'interroge que le calculateur moteur (norme OBD2 obligatoire). Pour accéder à l'ABS, l'Airbag (SRS) ou la transmission, il faut une valise 4 systèmes ou tous systèmes.",
      },
      {
        title: "Fonctions de réinitialisation et tests actifs",
        detail:
          "Vérifiez si vous avez besoin uniquement d'effacer un voyant moteur ou de lancer des opérations de maintenance : remise à zéro vidange, purge ABS, frein de parking électrique (EPB), codage injecteur ou régénération FAP.",
      },
      {
        title: "Politique de mises à jour et langue française",
        detail:
          "Certaines valises incluent des mises à jour gratuites à vie tandis que d'autres proposent une période incluse puis un renouvellement optionnel. Assurez-vous également que les menus sont disponibles en français.",
      },
    ],
    relatedGuides: [
      {
        slug: "meilleure-valise-diagnostic-obd2-francais",
        anchor: "guide complet des valises OBD2 autonomes en français",
      },
      {
        slug: "valise-diagnostic-peugeot-citroen-stellantis-sgw",
        anchor: "modèles compatibles véhicules Peugeot et Citroën récents",
      },
      {
        slug: "valise-diagnostic-regeneration-fap",
        anchor: "outils de diagnostic pour entretien et régénération FAP",
      },
      {
        slug: "valise-obd2-bluetooth-vs-ecran-autonome",
        anchor: "différences entre valise autonome et lecteur Bluetooth",
      },
      {
        slug: "klavkarr-210-vs-topdon-topscan-lite",
        anchor: "comparatif face-à-face de deux valises sans abonnement",
      },
    ],
    faq: [
      {
        question: "Une valise OBD2 avec écran fonctionne-t-elle sans connexion Wi-Fi au garage ?",
        answer:
          "Oui. Le diagnostic s'effectue directement via le câble OBD2 branché sur la prise du véhicule. Le Wi-Fi sert uniquement aux mises à jour logicielles ou à l'exportation de rapports.",
      },
      {
        question: "Toutes les valises à écran peuvent-elles éteindre un voyant Airbag ou ABS ?",
        answer:
          "Non. Un lecteur OBD2 basique comme l'Ancel AD310 ne communique qu'avec le calculateur moteur. Pour lire et effacer un défaut ABS ou Airbag après réparation, il faut au minimum une valise 4 systèmes comme la TOPDON AD600S ou une tablette complète comme l'Autel MK808S.",
      },
      {
        question: "La valise continue-t-elle de fonctionner si je ne renouvelle pas les mises à jour ?",
        answer:
          "Sur les tablettes autonomes, le logiciel déjà installé reste utilisable sur les véhicules couverts. Le renouvellement sert surtout à ajouter les nouveaux millésimes ou l'accès à certaines passerelles constructeurs récentes.",
      },
    ],
    updatedAt: "2026-12-14",
  },
  {
    slug: "boitiers-obd2-bluetooth",
    name: "Boîtiers OBD2 Bluetooth pour smartphone",
    shortTitle: "Boîtiers OBD2 Bluetooth",
    metaTitle: "Boîtiers OBD2 Bluetooth iPhone & Android : comparatif 2026",
    metaDescription:
      "Comparatif des lecteurs OBD2 Bluetooth pour smartphone : licence sans abonnement ou scanner multi-systèmes compact.",
    heroIntro:
      "Glissés dans la boîte à gants, les boîtiers OBD2 Bluetooth transforment un iPhone, un smartphone Android ou un ordinateur en outil de diagnostic. L'arbitrage principal se joue entre licence définitive sans abonnement et richesse des fonctions bidirectionnelles.",
    image: "/images/topdon-topscan-lite.webp",
    imageAlt: "Boîtier de diagnostic OBD2 Bluetooth compact posé à côté d'un smartphone",
    filterLabel: "Modèle de licence",
    filterOptions: [
      { value: "all", label: "Tous les boîtiers" },
      { value: "sans-abonnement", label: "Sans abonnement" },
      { value: "licence-annuelle", label: "1 an de mises à jour inclus" },
    ],
    buyingGuideTitle: "Comment choisir un boîtier OBD2 Bluetooth fiable ?",
    buyingCriteria: [
      {
        title: "Compatibilité iPhone (iOS) et Android",
        detail:
          "Les anciens adaptateurs génériques bon marché bloquent souvent sur iOS. Privilégiez un boîtier officiellement compatible Bluetooth iPhone et Android avec une application dédiée maintenue.",
      },
      {
        title: "Abonnement annuel vs achat unique",
        detail:
          "Comparez toujours le coût sur 3 ans : un boîtier abordable à l'achat peut nécessiter un renouvellement annuel après la première année, alors qu'une solution comme klavkarr 210 inclut la licence sans abonnement.",
      },
      {
        title: "Profondeur de diagnostic souhaitée",
        detail:
          "Pour lire et effacer un voyant moteur en français clair, une interface épurée suffit. Si vous visez le diagnostic tous systèmes et des tests actifs depuis votre téléphone, orientez-vous vers un dongle avancé.",
      },
    ],
    relatedGuides: [
      {
        slug: "meilleur-boitier-obd2-bluetooth-smartphone",
        anchor: "comparatif des lecteurs OBD2 sur téléphone",
      },
      {
        slug: "valise-obd2-bluetooth-vs-ecran-autonome",
        anchor: "faut-il choisir un boîtier smartphone ou une valise avec écran",
      },
      {
        slug: "klavkarr-210-vs-topdon-topscan-lite",
        anchor: "duel technique entre boîtier français et valise multi-marques",
      },
    ],
    faq: [
      {
        question: "Peut-on laisser un boîtier OBD2 Bluetooth branché en permanence ?",
        answer:
          "Il est préférable de le débrancher après le diagnostic. Même si la consommation est faible, laisser un dongle connecté plusieurs jours sur une batterie fatiguée peut accélérer sa décharge.",
      },
      {
        question: "Un boîtier OBD2 Bluetooth fonctionne-t-il sur PC ou Mac en plus du téléphone ?",
        answer:
          "Cela dépend du constructeur. Le klavkarr 210 fonctionne à la fois sur iPhone, Android, PC et Mac, alors que le TOPDON Topscan Lite est conçu autour de son application mobile iOS et Android.",
      },
      {
        question: "Faut-il un accès internet pendant le diagnostic sur smartphone ?",
        answer:
          "Une connexion peut être requise pour activer le compte ou télécharger les bases de véhicules lors de la première utilisation. Vérifiez les prérequis de l'application avant de partir en zone sans réseau.",
      },
    ],
    updatedAt: "2026-12-14",
  },
  {
    slug: "boosters-batterie",
    name: "Boosters de batterie voiture (démarreurs portables)",
    shortTitle: "Boosters de batterie",
    metaTitle: "Boosters de batterie voiture essence & diesel : comparatif 2026",
    metaDescription:
      "Comparatif des boosters de démarrage 12V pour voiture essence et diesel : ampérage, cylindrée supportée et sécurité anti-étincelles.",
    heroIntro:
      "Un booster au lithium permet de redémarrer seul une voiture dont la batterie 12 V est à plat, sans câbles ni second véhicule. Le choix dépend avant tout de votre motorisation (essence ou diesel), de la cylindrée et de l'usage hivernal.",
    image: "/images/noco-boost-gb70.webp",
    imageAlt: "Booster de batterie portable robuste avec pinces crocodile isolées dans un atelier",
    filterLabel: "Puissance / Profil",
    filterOptions: [
      { value: "all", label: "Tous les boosters" },
      { value: "compact-1000a", label: "Compact 1000 A (Diesel ≤ 3 L)" },
      { value: "heavy-2000a", label: "Haute puissance 2000 A+" },
      { value: "combo-compresseur", label: "2-en-1 Booster + Compresseur" },
    ],
    buyingGuideTitle: "Comment dimensionner un booster de batterie sans se tromper ?",
    buyingCriteria: [
      {
        title: "Cylindrée diesel vs essence",
        detail:
          "Un moteur diesel demande davantage de couple au démarrage qu'un essence, surtout par temps froid. Fiez-vous à la cylindrée diesel annoncée par le fabricant plutôt qu'au seul chiffre d'ampérage de crête.",
      },
      {
        title: "Protections électriques intégrées",
        detail:
          "Une protection contre l'inversion de polarité et un système anti-étincelles évitent d'endommager l'électronique embarquée lors du branchement dans l'obscurité ou sous la pluie.",
      },
      {
        title: "Encombrement et fonctions annexes",
        detail:
          "Un modèle compact tient dans la boîte à gants, tandis qu'un format 2-en-1 avec compresseur intégré remplace deux appareils dans le coffre au prix d'un volume un peu plus important.",
      },
    ],
    relatedGuides: [
      {
        slug: "meilleur-booster-batterie-voiture-diesel",
        anchor: "guide d'achat des démarreurs portables pour diesel et hiver",
      },
      {
        slug: "chargeur-mainteneur-batterie-ctek-vs-noco",
        anchor: "compléter son booster par un chargeur mainteneur de charge",
      },
      {
        slug: "meilleur-compresseur-pneu-portable-sans-fil",
        anchor: "vérifier sa pression avec un compresseur portable sur batterie",
      },
    ],
    faq: [
      {
        question: "Un booster remplace-t-il un chargeur de batterie secteur ?",
        answer:
          "Non. Le booster fournit une forte impulsion brève pour lancer le démarreur et vous permettre de rouler. Pour recharger lentement et entretenir une batterie affaiblie, un chargeur mainteneur secteur reste indispensable.",
      },
      {
        question: "À quelle fréquence faut-il recharger un booster rangé dans le coffre ?",
        answer:
          "Il est recommandé de contrôler le niveau de charge tous les 3 à 4 mois, et systématiquement avant les grands froids hivernaux ou après une tentative de démarrage.",
      },
      {
        question: "Un booster peut-il démarrer une batterie complètement à plat ?",
        answer:
          "Certains modèles comme le NOCO Boost GB70 intègrent un mode de forçage manuel permettant de démarrer même lorsque la tension de la batterie est très basse, en suivant scrupuleusement les consignes de polarité.",
      },
    ],
    updatedAt: "2026-12-14",
  },
  {
    slug: "chargeurs-batterie",
    name: "Chargeurs & mainteneurs de batterie voiture",
    shortTitle: "Chargeurs batterie",
    metaTitle: "Chargeurs mainteneurs de batterie AGM & Start-Stop 2026",
    metaDescription:
      "Comparatif des chargeurs intelligents et mainteneurs de charge 12V pour voiture, moto et batteries AGM / Start-Stop.",
    heroIntro:
      "Indispensables pour les voitures qui roulent peu, dorment dehors en hiver ou s'équipent en Start-Stop (AGM/EFB), les chargeurs intelligents rechargent sans surcharge et maintiennent la batterie à niveau durant plusieurs semaines.",
    image: "/images/ctek-mxs-5-0.webp",
    imageAlt: "Chargeur mainteneur de batterie intelligent connecté à une batterie 12V sur établi",
    filterLabel: "Intensité de charge",
    filterOptions: [
      { value: "all", label: "Tous les chargeurs" },
      { value: "5a-polyvalent", label: "5 A — Voiture & Moto" },
      { value: "10a-rapide", label: "10 A — Multi-chimies & LiFePO4" },
    ],
    buyingGuideTitle: "Comment choisir un chargeur mainteneur de batterie 12 V ?",
    buyingCriteria: [
      {
        title: "Intensité de charge (5 A vs 10 A)",
        detail:
          "Un chargeur 5 A convient parfaitement à l'entretien régulier d'une citadine, berline ou moto. Un modèle 10 A divise sensiblement le temps de charge sur les grosses batteries de SUV, utilitaires ou camping-cars.",
      },
      {
        title: "Compatibilité AGM, EFB et Lithium",
        detail:
          "Les véhicules équipés du Start-Stop utilisent des batteries AGM ou EFB dont la tension de charge diffère du plomb classique. Vérifiez aussi la présence d'un mode LiFePO4 si vous entretenez une batterie lithium.",
      },
      {
        title: "Compensation thermique et récupération",
        detail:
          "Un capteur de température adapte automatiquement la tension par temps froid, et un mode reconditionnement ou récupération basse tension aide à sauver une batterie très déchargée.",
      },
    ],
    relatedGuides: [
      {
        slug: "chargeur-mainteneur-batterie-ctek-vs-noco",
        anchor: "comparatif CTEK vs NOCO pour batterie AGM et Start-Stop",
      },
      {
        slug: "meilleur-booster-batterie-voiture-diesel",
        anchor: "choisir un booster de démarrage puissant en hiver",
      },
    ],
    faq: [
      {
        question: "Peut-on charger une batterie sans la débrancher de la voiture ?",
        answer:
          "Les chargeurs intelligents modernes comme le CTEK MXS 5.0 et le NOCO GENIUS10 sont conçus pour charger la batterie en place en protégeant l'électronique, tout en respectant les points de masse recommandés par le constructeur du véhicule.",
      },
      {
        question: "Quelle différence entre mode AGM et mode normal sur un chargeur ?",
        answer:
          "Le mode AGM applique une tension de charge légèrement plus élevée adaptée aux batteries à électrolyte absorbé des véhicules Start-Stop, assurant une charge complète sans dégrader la longévité.",
      },
      {
        question: "Combien de temps peut-on laisser un mainteneur branché ?",
        answer:
          "En mode maintien (float/pulse), ces appareils peuvent rester branchés plusieurs semaines ou tout un hiver sur un véhicule immobilisé dans un garage sec.",
      },
    ],
    updatedAt: "2026-12-14",
  },
  {
    slug: "compresseurs-testeurs",
    name: "Compresseurs de pneus portables sans fil",
    shortTitle: "Compresseurs sans fil",
    metaTitle: "Compresseurs pneu portables sans fil 150 PSI : comparatif 2026",
    metaDescription:
      "Comparatif des gonfleurs de pneus sans fil sur batterie avec arrêt automatique et écran numérique pour voiture, moto et vélo.",
    heroIntro:
      "Contrôler et ajuster la pression des pneus à froid avant un long trajet ou un contrôle technique devient rapide avec un gonfleur sans fil à arrêt automatique. Ce rayon compare deux modèles compacts 150 PSI faciles à laisser dans le coffre.",
    image: "/images/xiaomi-air-compressor-2.webp",
    imageAlt: "Compresseur de pneu portable sans fil posé sur l'asphalte près d'une roue de voiture",
    filterLabel: "Positionnement",
    filterOptions: [
      { value: "all", label: "Tous les compresseurs" },
      { value: "modes-prereglables", label: "6 modes préréglés" },
      { value: "petit-budget", label: "Ultra-compact petit budget" },
    ],
    buyingGuideTitle: "Comment choisir un compresseur de pneu portable sur batterie ?",
    buyingCriteria: [
      {
        title: "Précision de l'écran et arrêt automatique",
        detail:
          "Un manomètre numérique lisible en bar et PSI avec arrêt automatique à la pression cible évite le surgonflage et rend l'ajustement régulier à froid très fiable.",
      },
      {
        title: "Pression maximale et débit d'air",
        detail:
          "Une capacité de 150 PSI (environ 10,3 bar) couvre largement les pneus de voiture (2,0 à 2,8 bar), de moto et de vélo route. Regardez le temps annoncé pour regonfler un pneu ou faire un appoint.",
      },
      {
        title: "Embouts fournis et recharge USB",
        detail:
          "La présence d'adaptateurs Presta/Schrader et d'aiguille ballon augmente la polyvalence, et une recharge USB permet de refaire le plein d'énergie directement sur une prise de voiture.",
      },
    ],
    relatedGuides: [
      {
        slug: "meilleur-compresseur-pneu-portable-sans-fil",
        anchor: "guide des gonfleurs portables à arrêt automatique",
      },
      {
        slug: "meilleur-booster-batterie-voiture-diesel",
        anchor: "découvrir les boosters de démarrage pour compléter le coffre",
      },
    ],
    faq: [
      {
        question: "Un petit compresseur sans fil suffit-il pour des pneus de SUV ?",
        answer:
          "Pour ajuster régulièrement la pression de 0,2 à 0,5 bar sur quatre pneus, un gonfleur sans fil 150 PSI convient très bien. En revanche, pour regonfler entièrement un très gros pneu de 4x4 à plat, il faudra prévoir une pause de refroidissement ou un modèle plus puissant.",
      },
      {
        question: "Faut-il mesurer la pression des pneus à froid ou après avoir roulé ?",
        answer:
          "Toujours à froid (véhicule à l'arrêt depuis au moins deux heures ou ayant roulé moins de 3 km). C'est l'un des principaux avantages d'avoir un gonfleur portable chez soi plutôt que d'aller en station-service.",
      },
      {
        question: "Un défaut de pression peut-il déclencher un voyant au tableau de bord ?",
        answer:
          "Oui, le voyant TPMS s'allume dès qu'un pneu perd de la pression, fréquemment lors des premières baisses de température en automne et en hiver. Ajuster la pression à froid permet généralement d'éteindre l'alerte après quelques kilomètres.",
      },
    ],
    updatedAt: "2026-12-14",
  },
];

export function getCategoryBySlug(slug: string): CategoryInfo | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getAllCategorySlugs(): CategorySlug[] {
  return CATEGORIES.map((c) => c.slug);
}
