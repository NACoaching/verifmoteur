import type { CategorySlug, Product } from "@/types";

export const PRODUCTS: Product[] = [
  {
    slug: "topdon-ad600s",
    name: "TOPDON Valise Diagnostic Auto AD600S, 4 systèmes et 9 Réinitialisations",
    shortName: "TOPDON AD600S",
    brand: "TOPDON",
    category: "valises-obd2-ecran",
    badge: "Meilleur équilibre sans abonnement",
    budgetRange: "Entre 240 € et 300 €",
    budgetBucket: "150-300",
    filterTag: "4-systemes",
    amazonUrl: "https://link.amazon/B0c4JzZBl",
    image: "/images/topdon-ad600s.webp",
    imageAlt: "Valise de diagnostic auto autonome avec écran couleur pour 4 systèmes et 9 réinitialisations",
    summary:
      "Valise autonome à écran tactile et touches physiques couvrant les 4 calculateurs clés (moteur, transmission, ABS, airbag) avec 9 fonctions de réinitialisation et mises à jour gratuites.",
    keyMetrics: [
      { label: "Systèmes couverts", value: "4 (Moteur, Boîte, ABS, Airbag)" },
      { label: "Réinitialisations", value: "9 fonctions (vidange, purge ABS…)" },
      { label: "Mises à jour", value: "Gratuites (sans abonnement)" },
      { label: "Format", value: "Valise autonome avec écran" },
    ],
    pros: [
      "Mises à jour gratuites incluses, sans frais annuels à prévoir après l'achat",
      "Couvre les 4 systèmes essentiels : moteur, transmission, ABS et airbag",
      "9 fonctions de réinitialisation courantes dont vidange et purge de frein ABS",
      "Boutons physiques en complément de l'écran, pratiques avec des mains sales",
    ],
    cons: [
      "Ne couvre pas l'ensemble des calculateurs secondaires (confort, multimédia) comme une tablette tous systèmes",
      "Pas de tests actifs bidirectionnels avancés sur tous les actionneurs",
    ],
    chooseIf:
      "Vous entretenez vous-même votre voiture (vidange, freins, suivi défauts moteur/ABS/airbag) et voulez une valise autonome en français sans abonnement annuel.",
    avoidIf:
      "Vous avez besoin de tests bidirectionnels complets ou du codage d'injecteurs sur de nombreux calculateurs (orientez-vous plutôt vers l'Autel MaxiCOM MK808S).",
    technicalAnalysis: [
      "La TOPDON AD600S occupe le juste milieu pour le particulier exigeant. Contrairement aux lecteurs OBD2 d'entrée de gamme cantonnés au seul voyant moteur, elle interroge quatre calculateurs critiques : moteur, transmission, système de freinage ABS et airbag (SRS). C'est précisément ce qui permet de diagnostiquer un capteur de roue ABS défaillant ou un défaut de prétensionneur avant le contrôle technique.",
      "Son autre point fort tient à son modèle économique : la fiche constructeur annonce des mises à jour gratuites. Sur trois ans d'utilisation, cette absence d'abonnement obligatoire la rend nettement plus prévisible que certains scanners mobiles à licence renouvelable. Les 9 fonctions de réinitialisation couvrent les opérations d'entretien courantes, notamment la remise à zéro vidange et la purge de frein ABS.",
      "Côté ergonomie, son châssis renforcé combine écran couleur, touches directionnelles et lecture directe de la tension batterie. Elle ne nécessite aucun smartphone et reste opérationnelle immédiatement dans un garage sans connexion permanente.",
    ],
    fullSpecs: [
      { label: "Référence", value: "TOPDON AD600S" },
      { label: "Type d'appareil", value: "Valise diagnostic autonome filaire avec écran" },
      { label: "Calculateurs diagnostiqués", value: "Moteur, Transmission, ABS, Airbag (4 systèmes)" },
      { label: "Fonctions de maintenance", value: "9 réinitialisations (service vidange, purge frein ABS, etc.)" },
      { label: "Protocoles OBD2", value: "OBDII / EOBD" },
      { label: "Politique de mise à jour", value: "Mise à jour gratuite annoncée par le fabricant" },
      { label: "Fonction complémentaire", value: "Lecture tension batterie (Battery Voltage)" },
    ],
    idealProfile:
      "Automobiliste bricoleur entretenant 1 à 3 véhicules familiaux et cherchant un outil autonome, fiable sur les 4 systèmes majeurs, sans abonnement annuel.",
    authorVerdict:
      "La TOPDON AD600S offre un compromis très cohérent entre profondeur de diagnostic (4 systèmes + 9 resets) et maîtrise du budget sur la durée grâce aux mises à jour gratuites.",
    relatedGuideSlug: "meilleure-valise-diagnostic-obd2-francais",
    relatedGuideTitle: "Meilleure valise diagnostic OBD2 en français sans abonnement",
    faq: [
      {
        question: "La TOPDON AD600S nécessite-t-elle un abonnement après la première année ?",
        answer:
          "Non, la fiche produit TOPDON précise que les mises à jour sont gratuites, ce qui évite un abonnement annuel récurrent.",
      },
      {
        question: "Peut-elle éteindre un voyant ABS ou Airbag après remplacement d'un capteur ?",
        answer:
          "Oui, les systèmes ABS et Airbag font partie des 4 calculateurs pris en charge par l'AD600S pour lire et effacer les codes défauts une fois la pièce réparée.",
      },
      {
        question: "Faut-il un téléphone pour utiliser la TOPDON AD600S ?",
        answer:
          "Non, c'est une valise entièrement autonome avec son propre écran et ses boutons de navigation.",
      },
    ],
    publishedAt: "2026-12-14",
    updatedAt: "2026-12-14",
  },
  {
    slug: "autel-maxicom-mk808s",
    name: "Autel MaxiCOM MK808S Valise Diagnostic Auto Bidirectionnelle 28+ Services",
    shortName: "Autel MaxiCOM MK808S",
    brand: "Autel",
    category: "valises-obd2-ecran",
    badge: "Meilleure valise bidirectionnelle",
    budgetRange: "Entre 340 € et 420 €",
    budgetBucket: "plus-300",
    filterTag: "bidirectionnel",
    amazonUrl: "https://link.amazon/B060DIZAt",
    image: "/images/autel-maxicom-mk808s.webp",
    imageAlt: "Tablette de diagnostic automobile Autel bidirectionnelle avec mallette sur établi",
    summary:
      "Tablette de diagnostic Android 11.0 avec tests actifs bidirectionnels, plus de 28 fonctions de service et codage d'injecteurs pour les interventions mécaniques avancées.",
    keyMetrics: [
      { label: "Système d'exploitation", value: "Android 11.0" },
      { label: "Fonctions de service", value: "28+ services (dont codage injecteur)" },
      { label: "Diagnostic avancé", value: "Bidirectionnel / Test Actif" },
      { label: "Format", value: "Tablette tactile + mallette" },
    ],
    pros: [
      "Tests actifs bidirectionnels pour piloter directement des actionneurs (vannes, ventilateurs, relais)",
      "Plus de 28 fonctions de service incluant le codage d'injecteurs",
      "Plateforme Android 11.0 fluide sur grand écran tactile lisible",
      "Livrée en mallette rigide adaptée au rangement atelier",
    ],
    cons: [
      "Budget supérieur aux valises 4 systèmes destinées à un usage occasionnel",
      "Prise en main plus riche : surdimensionnée si vous voulez seulement lire un voyant moteur",
    ],
    chooseIf:
      "Vous faites de la mécanique régulière (injecteurs, FAP, diagnostics multi-calculateurs, tests d'actionneurs) et souhaitez une vraie tablette bidirectionnelle.",
    avoidIf:
      "Vous cherchez simplement à lire et effacer un code défaut moteur occasionnel avant le contrôle technique.",
    technicalAnalysis: [
      "Avec la MaxiCOM MK808S (version Android 11.0), on change de catégorie par rapport aux petits lecteurs OBD2. Le point clé est la commande bidirectionnelle (Test Actif) : au lieu de simplement constater un code défaut, la tablette peut envoyer des ordres aux composants du véhicule pour vérifier leur réaction en direct et isoler une pièce défectueuse avant de la remplacer.",
      "Ses plus de 28 fonctions de service, incluant le codage d'injecteurs, la destinent aux particuliers très avertis ou aux petits entretiens multi-véhicules. Sur les moteurs diesel modernes sujets aux pannes d'injection, de vanne EGR ou de filtre à particules, disposer d'une tablette de ce calibre évite de multiplier les allers-retours en concession.",
      "Avant achat sur un véhicule Stellantis ou Renault très récent équipé d'une passerelle SGW, vérifiez toujours les modalités d'accès AutoAuth ou passerelle constructeur requises par le millésime précis de votre voiture.",
    ],
    fullSpecs: [
      { label: "Référence", value: "Autel MaxiCOM MK808S (édition 2026)" },
      { label: "Système", value: "Android 11.0" },
      { label: "Diagnostic", value: "Bidirectionnel / Test Actif" },
      { label: "Fonctions de service", value: "28+ services, codage injecteur" },
      { label: "Équivalence gamme", value: "Fonctionnalités annoncées proches MX808S / MK900" },
      { label: "Accessoire inclus", value: "Mallette de transport rigide" },
    ],
    idealProfile:
      "Mécanicien amateur confirmé ou foyer possédant plusieurs véhicules souhaitant un diagnostic bidirectionnel complet et plus de 28 fonctions d'entretien.",
    authorVerdict:
      "La MaxiCOM MK808S est la référence la plus complète de notre sélection pour qui veut piloter des tests actifs et accéder à plus de 28 services sur grand écran Android 11.",
    relatedGuideSlug: "valise-diagnostic-regeneration-fap",
    relatedGuideTitle: "Valise diagnostic pour régénération FAP et entretien diesel",
    faq: [
      {
        question: "À quoi sert le test actif bidirectionnel de l'Autel MK808S ?",
        answer:
          "Il permet d'actionner temporairement un composant depuis la tablette (par exemple un ventilateur, un relais ou une vanne) afin de vérifier s'il répond mécaniquement, ce qui accélère le diagnostic d'une panne.",
      },
      {
        question: "Quelle différence entre l'Autel MK808S et la TOPDON AD600S ?",
        answer:
          "La TOPDON AD600S se concentre sur 4 systèmes et 9 réinitialisations avec mises à jour gratuites, tandis que l'Autel MK808S monte en gamme avec plus de 28 services, le codage injecteur et les tests actifs bidirectionnels.",
      },
      {
        question: "L'Autel MK808S convient-elle à un débutant ?",
        answer:
          "Elle reste accessible via son interface tactile Android, mais ses fonctions avancées demandent de la prudence : il est déconseillé de modifier un codage sans connaître la procédure exacte du constructeur.",
      },
    ],
    publishedAt: "2026-12-14",
    updatedAt: "2026-12-14",
  },
  {
    slug: "ancel-ad310",
    name: "Ancel AD310 Valise Diagnostic Auto Multimarque Universel OBD2",
    shortName: "Ancel AD310",
    brand: "Ancel",
    category: "valises-obd2-ecran",
    badge: "Meilleur petit budget",
    budgetRange: "Moins de 45 €",
    budgetBucket: "moins-60",
    filterTag: "lecteur-moteur",
    amazonUrl: "https://link.amazon/B00KBs6WP",
    image: "/images/ancel-ad310.webp",
    imageAlt: "Lecteur de codes défauts OBD2 filaire compact Ancel AD310 sur un établi",
    summary:
      "Lecteur de codes défauts moteur OBD2/EOBD+CAN filaire, prêt à l'emploi en français sans application à installer, idéal pour contrôler un voyant moteur à petit budget.",
    keyMetrics: [
      { label: "Usage principal", value: "Lecture / effacement codes moteur" },
      { label: "Interface", value: "Français, sans application" },
      { label: "Protocoles", value: "OBDII / EOBD + CAN" },
      { label: "Contrôle antipollution", value: "Statut I/M Readiness (Smog)" },
    ],
    pros: [
      "Prêt à l'emploi immédiatement : aucune application ni compte à créer",
      "Menus en français et prise en main directe avec 4 boutons",
      "Affiche les données moteur en temps réel et l'état I/M Readiness avant contrôle technique",
      "Alimenté directement par la prise OBD2 du véhicule (pas de batterie interne à recharger)",
    ],
    cons: [
      "Limité au calculateur moteur OBD2 : ne lit pas les défauts ABS, Airbag ou boîte de vitesses",
      "Aucune fonction de maintenance (pas de reset vidange, EPB ni régénération FAP)",
    ],
    chooseIf:
      "Vous voulez un boîtier simple, peu encombrant et économique à garder dans la boîte à gants pour lire et effacer un voyant moteur sans smartphone.",
    avoidIf:
      "Vous avez un voyant ABS/Airbag allumé ou besoin de fonctions d'entretien (vidange, frein électrique, FAP).",
    technicalAnalysis: [
      "L'Ancel AD310 répond à un besoin très précis : savoir en moins d'une minute pourquoi le voyant moteur orange s'est allumé, sans installer d'application mobile ni créer de compte en ligne. Branché sur la prise OBD2, il s'alimente directement via le véhicule et propose les modes OBD2 standards (lecture/effacement DTC, données temps réel, arrêt sur image, bibliothèque de codes et statut I/M Readiness).",
      "Son écran monochrome rétroéclairé privilégie la simplicité et la lisibilité plutôt que l'esthétique. Pour un automobiliste qui souhaite simplement vérifier si un voyant correspond à une sonde lambda, un raté d'allumage ou un capteur avant de contacter un garage, il remplit exactement sa mission à un budget très contenu.",
      "Il faut toutefois connaître ses limites dès le départ : comme tout lecteur OBD2 pur, il n'accède pas aux calculateurs propriétaires (ABS, Airbag, climatisation, FAP forcé). C'est un outil de contrôle moteur pur, pas une valise d'atelier.",
    ],
    fullSpecs: [
      { label: "Référence", value: "Ancel AD310" },
      { label: "Protocoles supportés", value: "OBDII / EOBD + CAN" },
      { label: "Langue", value: "Français inclus" },
      { label: "Fonctions clés", value: "Lecture/effacement codes moteur, données temps réel, I/M Readiness, DTC Lookup" },
      { label: "Alimentation", value: "Via prise OBD2 du véhicule" },
      { label: "Application requise", value: "Aucune (fonctionnement autonome)" },
    ],
    idealProfile:
      "Conducteur recherchant un lecteur de codes moteur simple et fiable à petit budget pour comprendre un voyant moteur et vérifier l'état antipollution.",
    authorVerdict:
      "Sans fioritures ni abonnement, l'Ancel AD310 reste la porte d'entrée la plus directe pour lire un défaut moteur en français dès qu'un voyant s'allume.",
    relatedGuideSlug: "valise-obd2-bluetooth-vs-ecran-autonome",
    relatedGuideTitle: "Valise OBD2 Bluetooth vs écran autonome : lequel choisir ?",
    faq: [
      {
        question: "L'Ancel AD310 peut-il effacer le témoin de vidange ?",
        answer:
          "Non, l'Ancel AD310 se concentre sur les codes défauts moteur OBD2. Pour réinitialiser un témoin d'entretien ou de vidange, il faut passer sur une valise avec fonctions de maintenance comme la TOPDON AD600S.",
      },
      {
        question: "Fonctionne-t-il sur toutes les voitures essence et diesel ?",
        answer:
          "Il fonctionne sur les véhicules conformes à la norme OBD2/EOBD (en Europe, essence à partir de 2001 et diesel à partir de 2004) pour la partie moteur.",
      },
      {
        question: "Y a-t-il des piles ou une batterie à recharger dans l'Ancel AD310 ?",
        answer:
          "Non, il s'alimente directement sur la prise diagnostic 12 V de la voiture dès qu'il est branché.",
      },
    ],
    publishedAt: "2026-12-14",
    updatedAt: "2026-12-14",
  },
  {
    slug: "klavkarr-210",
    name: "Valise Diagnostic Auto Multimarque klavkarr 210 OBD2 Bluetooth",
    shortName: "klavkarr 210",
    brand: "klavkarr",
    category: "boitiers-obd2-bluetooth",
    badge: "Meilleur Bluetooth sans abonnement",
    budgetRange: "Entre 130 € et 170 €",
    budgetBucket: "60-150",
    filterTag: "sans-abonnement",
    amazonUrl: "https://link.amazon/B0fLwwksA",
    image: "/images/klavkarr-210.webp",
    imageAlt: "Boîtier de diagnostic OBD2 Bluetooth noir mat posé près d'un smartphone dans un habitacle",
    summary:
      "Boîtier OBD2 Bluetooth conçu en français, compatible iPhone, Android, PC et Mac, livré avec licence logicielle complète incluse et sans aucun abonnement à payer.",
    keyMetrics: [
      { label: "Connexion", value: "Bluetooth (iPhone, Android, PC, Mac)" },
      { label: "Abonnement", value: "Aucun (licence complète incluse)" },
      { label: "Langue", value: "100 % en français" },
      { label: "Motorisations", value: "Essence & Diesel OBD2" },
    ],
    pros: [
      "Licence logicielle complète incluse : zéro abonnement annuel après l'achat",
      "Interface et documentation pensées 100 % en français",
      "Multi-plateforme : utilisable sur iPhone, Android, PC et Mac",
      "Format compact sans fil qui se range facilement dans la boîte à gants",
    ],
    cons: [
      "Budget initial plus élevé que les dongles Bluetooth à abonnement annuel",
      "Moins orienté tests actifs bidirectionnels qu'une tablette d'atelier comme l'Autel MK808S",
    ],
    chooseIf:
      "Vous voulez un boîtier Bluetooth fiable en vrai français, compatible iOS/Android/ordinateur, avec une licence définitive sans jamais payer d'abonnement.",
    avoidIf:
      "Vous recherchez un petit prix d'entrée ou des commandes bidirectionnelles avancées sur tous les calculateurs (voir TOPDON Topscan Lite ou Autel MK808S).",
    technicalAnalysis: [
      "Le klavkarr 210 se démarque sur le marché des boîtiers Bluetooth par deux choix assumés : une interface 100 % en français sans traduction approximative, et une licence logicielle complète incluse sans abonnement récurrent. Là où plusieurs concurrents affichent un tarif d'appel bas puis facturent un renouvellement annuel, le coût du klavkarr 210 est connu dès le premier jour.",
      "Sa polyvalence multi-supports (iPhone, Android, PC et Mac) est un atout concret : on peut faire un contrôle rapide sur smartphone dans le garage, puis exploiter les relevés plus confortablement sur un ordinateur portable. Il couvre le diagnostic des véhicules essence et diesel OBD2 pour lire et effacer le voyant moteur sans passer par le garagiste.",
      "Pour un automobiliste français qui privilégie la clarté des explications de défauts, la stabilité de connexion Bluetooth et l'absence totale de frais cachés sur la durée, c'est l'option la plus sereine du rayon Bluetooth.",
    ],
    fullSpecs: [
      { label: "Référence", value: "klavkarr 210" },
      { label: "Connectivité", value: "Bluetooth" },
      { label: "Appareils compatibles", value: "iPhone (iOS), Android, PC, Mac" },
      { label: "Langue", value: "100 % en français" },
      { label: "Licence & abonnement", value: "Licence logicielle complète incluse, aucun abonnement" },
      { label: "Motorisations", value: "Voitures Essence & Diesel (OBD2)" },
    ],
    idealProfile:
      "Particulier équipé d'un smartphone ou d'un ordinateur qui refuse les abonnements annuels et veut un diagnostic auto clair en français.",
    authorVerdict:
      "Le klavkarr 210 justifie son positionnement par sa licence définitive sans abonnement, sa compatibilité iOS/Android/PC/Mac et son logiciel pensé en français.",
    relatedGuideSlug: "klavkarr-210-vs-topdon-topscan-lite",
    relatedGuideTitle: "klavkarr 210 vs TOPDON Topscan Lite : sans abonnement ou licence annuelle ?",
    faq: [
      {
        question: "Faut-il payer un supplément pour débloquer l'application du klavkarr 210 ?",
        answer:
          "Non, la fiche produit précise que la licence logicielle complète est incluse avec aucun abonnement à payer.",
      },
      {
        question: "Le klavkarr 210 fonctionne-t-il sur iPhone sans adaptateur supplémentaire ?",
        answer:
          "Oui, le boîtier est compatible en Bluetooth avec iPhone, Android ainsi que sur PC et Mac.",
      },
      {
        question: "Peut-on l'utiliser sur plusieurs voitures du foyer ?",
        answer:
          "Oui, c'est un outil multimarque OBD2 qui n'est pas verrouillé sur un seul numéro de châssis (VIN) pour la lecture de base.",
      },
    ],
    publishedAt: "2026-12-14",
    updatedAt: "2026-12-14",
  },
  {
    slug: "topdon-topscan-lite",
    name: "TOPDON Topscan Lite Bluetooth Valise Diagnostic Auto iPhone & Android",
    shortName: "TOPDON Topscan Lite",
    brand: "TOPDON",
    category: "boitiers-obd2-bluetooth",
    badge: "Meilleur compact multi-systèmes",
    budgetRange: "Entre 50 € et 80 €",
    budgetBucket: "60-150",
    filterTag: "licence-annuelle",
    amazonUrl: "https://link.amazon/B09d0MJ4S",
    image: "/images/topdon-topscan-lite.webp",
    imageAlt: "Dongle de diagnostic OBD2 Bluetooth format poche posé à côté d'un smartphone",
    summary:
      "Dongle Bluetooth ultra-compact pour iPhone et Android combinant diagnostic tous systèmes, 8+ fonctions de réinitialisation et tests actifs, avec 1 an de mises à jour inclus.",
    keyMetrics: [
      { label: "Couverture", value: "Diagnostic tous systèmes" },
      { label: "Fonctions avancées", value: "8+ resets + Tests Actifs" },
      { label: "Compatibilité mobile", value: "iPhone & Android (Bluetooth)" },
      { label: "Mises à jour", value: "1 an inclus (renouvellement ensuite)" },
    ],
    pros: [
      "Format de poche qui tient dans la boîte à gants tout en offrant un diagnostic tous systèmes",
      "Intègre des tests actifs (commandes directes) et 8+ fonctions de réinitialisation",
      "Ticket d'entrée très accessible pour des fonctions habituellement réservées aux tablettes",
      "Compatible iPhone et Android en Bluetooth",
    ],
    cons: [
      "Seulement 1 an de mises à jour inclus : prévoir un coût de renouvellement annuel pour garder l'accès complet au-delà",
      "Dépendant du smartphone (batterie, application et connexion pour les téléchargements)",
    ],
    chooseIf:
      "Vous voulez le maximum de fonctions (tous systèmes, 8+ resets, tests actifs) dans un dongle de poche à petit ticket d'entrée, en ayant conscience du renouvellement après 1 an.",
    avoidIf:
      "Vous refusez par principe tout renouvellement annuel au bout de 12 mois (préférez le klavkarr 210 ou la TOPDON AD600S).",
    technicalAnalysis: [
      "Le TOPDON Topscan Lite illustre parfaitement l'évolution des dongles OBD2 modernes : dans un boîtier pas plus grand qu'une clé épaisse, il embarque un diagnostic tous systèmes, plus de 8 fonctions de maintenance et des tests actifs permettant d'envoyer des commandes directes au moteur via l'application iPhone ou Android.",
      "Le point de vigilance à connaître avant achat concerne la durée de licence : la fiche constructeur mentionne clairement 1 an de mises à jour gratuites. Si vous ne vous en servez que ponctuellement la première année pour résoudre une panne précise, le rapport fonctions/budget est redoutable. En revanche, sur un horizon de 3 à 5 ans, il faut intégrer le coût du renouvellement annuel face à une solution sans abonnement.",
      "C'est donc un excellent choix pour l'utilisateur à l'aise sur smartphone qui veut des fonctions avancées (tests actifs, multi-calculateurs) sans investir immédiatement dans une grande tablette.",
    ],
    fullSpecs: [
      { label: "Référence", value: "TOPDON Topscan Lite" },
      { label: "Connectivité", value: "Bluetooth" },
      { label: "Appareils compatibles", value: "iPhone (iOS) & Android" },
      { label: "Couverture", value: "Diagnostic tous systèmes + lecture codes défauts" },
      { label: "Fonctions", value: "8+ fonctions de réinitialisation, Tests Actifs" },
      { label: "Mises à jour", value: "1 an de mises à jour gratuites inclus" },
    ],
    idealProfile:
      "Automobiliste connecté souhaitant un outil ultra-compact capable de diagnostics tous systèmes et de tests actifs sur smartphone à budget d'entrée maîtrisé.",
    authorVerdict:
      "Redoutablement complet pour sa taille grâce aux tests actifs et au diagnostic tous systèmes, à condition d'anticiper le renouvellement logiciel après la première année.",
    relatedGuideSlug: "meilleur-boitier-obd2-bluetooth-smartphone",
    relatedGuideTitle: "Meilleur boîtier OBD2 Bluetooth pour smartphone (iOS & Android)",
    faq: [
      {
        question: "Que se passe-t-il après la première année sur le TOPDON Topscan Lite ?",
        answer:
          "La première année inclut les mises à jour et l'accès complet aux fonctions avancées. Au-delà des 12 mois, un renouvellement annuel est nécessaire pour conserver les mises à jour et l'ensemble des fonctions constructeurs.",
      },
      {
        question: "Le Topscan Lite permet-il d'accéder à d'autres calculateurs que le moteur ?",
        answer:
          "Oui, la fiche constructeur indique un diagnostic tous systèmes ainsi que plus de 8 fonctions de maintenance et des tests actifs.",
      },
      {
        question: "Peut-on l'utiliser sur PC Windows ou Mac ?",
        answer:
          "Non, le Topscan Lite est conçu pour fonctionner avec l'application dédiée sur iPhone et Android.",
      },
    ],
    publishedAt: "2026-12-14",
    updatedAt: "2026-12-14",
  },
  {
    slug: "noco-boost-gb40",
    name: "NOCO Boost GB40 Booster Batterie 1000A pour Essence 6,0L et Diesel 3,0L",
    shortName: "NOCO Boost GB40",
    brand: "NOCO",
    category: "boosters-batterie",
    badge: "Meilleur booster compact",
    budgetRange: "Entre 90 € et 120 €",
    budgetBucket: "60-150",
    filterTag: "compact-1000a",
    amazonUrl: "https://link.amazon/B0gdUUBiu",
    image: "/images/noco-boost-gb40.webp",
    imageAlt: "Booster de batterie lithium compact 1000A avec pinces isolées rouge et noire",
    summary:
      "Démarreur portable 12 V de 1000 A avec technologie UltraSafe anti-étincelles, dimensionné pour les moteurs essence jusqu'à 6,0 L et diesel jusqu'à 3,0 L.",
    keyMetrics: [
      { label: "Courant de crête", value: "1000 A (12 V)" },
      { label: "Motorisations max", value: "Essence 6,0 L / Diesel 3,0 L" },
      { label: "Autonomie annoncée", value: "Jusqu'à 20 démarrages" },
      { label: "Sécurité", value: "UltraSafe anti-étincelles & polarité" },
    ],
    pros: [
      "Système UltraSafe anti-étincelles et protection contre l'inversion de polarité rassurant",
      "Couvre l'immense majorité des citadines, berlines et SUV (essence ≤ 6 L, diesel ≤ 3 L)",
      "Recharge annoncée en 3 heures pour jusqu'à 20 démarrages",
      "Format compact facile à loger dans la boîte à gants, avec lampe LED et port USB",
    ],
    cons: [
      "Moins de marge en grand froid sur les gros diesels > 3,0 L ou batteries totalement à plat (voir GB70)",
      "Pas de compresseur d'air intégré",
    ],
    chooseIf:
      "Vous conduisez une citadine, berline, moto ou SUV essence/diesel jusqu'à 3,0 L et cherchez un booster compact, éprouvé et très sûr à manipuler.",
    avoidIf:
      "Vous conduisez un gros utilitaire, un 4x4 diesel > 3,0 L ou vivez en montagne avec des démarrages très difficiles l'hiver (préférez le GB70).",
    technicalAnalysis: [
      "Le NOCO Boost Plus GB40 est devenu un standard dans le coffre des particuliers grâce à son équilibre entre encombrement réduit et sécurité électrique. Sa technologie UltraSafe empêche les étincelles lors du branchement des pinces et coupe le circuit en cas d'inversion de polarité — un vrai plus quand on intervient dans le noir sur un parking.",
      "Avec 1000 A en 12 V, il est dimensionné pour les moteurs essence jusqu'à 6,0 L et diesel jusqu'à 3,0 L, ce qui englobe la quasi-totalité du parc automobile particulier français (1.2 PureTech, 1.5 dCi, 1.6/2.0 HDi/TDI). Le fabricant annonce une recharge complète en 3 heures pour une réserve allant jusqu'à 20 démarrages, avec en bonus une fonction batterie externe USB et une lampe LED.",
      "Sa limite naturelle apparaît sur les très grosses cylindrées diesel ou lorsque la batterie est gelée et profondément effondrée : dans ce scénario exigeant, son grand frère le GB70 offre une réserve de puissance doublée.",
    ],
    fullSpecs: [
      { label: "Référence", value: "NOCO Boost Plus GB40" },
      { label: "Tension & courant", value: "12 V — 1000 A" },
      { label: "Cylindrée max essence", value: "Jusqu'à 6,0 L" },
      { label: "Cylindrée max diesel", value: "Jusqu'à 3,0 L" },
      { label: "Sécurité", value: "UltraSafe anti-étincelles et anti-inversion de polarité" },
      { label: "Autonomie / recharge", value: "Jusqu'à 20 démarrages — recharge complète en 3 h" },
      { label: "Fonctions annexes", value: "Batterie externe USB, lampe LED intégrée" },
    ],
    idealProfile:
      "Conducteur de voiture essence ou diesel courant (jusqu'à 3,0 L) voulant un booster compact, sûr et simple à utiliser en cas de panne de batterie.",
    authorVerdict:
      "Le NOCO GB40 reste le choix le plus rationnel pour 90 % des voitures particulières grâce à son format compact et ses protections UltraSafe.",
    relatedGuideSlug: "meilleur-booster-batterie-voiture-diesel",
    relatedGuideTitle: "Meilleur booster de batterie pour voiture diesel en hiver",
    faq: [
      {
        question: "Le NOCO GB40 suffit-il pour un diesel 2.0 HDi ou 2.0 TDI ?",
        answer:
          "Oui, le GB40 est annoncé jusqu'à 3,0 L en diesel, ce qui couvre les moteurs 1.5, 1.6 et 2.0 diesel courants. En cas de températures très négatives ou de batterie ancienne, garder une marge avec le GB70 reste pertinent.",
      },
      {
        question: "Peut-on utiliser le NOCO GB40 sur une moto 12 V ?",
        answer:
          "Oui, la fiche constructeur confirme sa compatibilité avec les batteries 12 V de voitures et de motos.",
      },
      {
        question: "Combien de temps faut-il pour recharger le GB40 ?",
        answer:
          "NOCO annonce une recharge complète en 3 heures pour une réserve permettant jusqu'à 20 démarrages.",
      },
    ],
    publishedAt: "2026-12-14",
    updatedAt: "2026-12-14",
  },
  {
    slug: "noco-boost-gb70",
    name: "NOCO Boost GB70 Booster Batterie 2000A pour Essence 8,0L et Diesel 6,0L",
    shortName: "NOCO Boost GB70",
    brand: "NOCO",
    category: "boosters-batterie",
    badge: "Meilleur booster gros diesel",
    budgetRange: "Entre 180 € et 230 €",
    budgetBucket: "150-300",
    filterTag: "heavy-2000a",
    amazonUrl: "https://link.amazon/B0j29GfFl",
    image: "/images/noco-boost-gb70.webp",
    imageAlt: "Booster de démarrage haute puissance 2000A avec pinces renforcées dans un garage",
    summary:
      "Démarreur lithium 12 V haute puissance de 2000 A conçu pour les gros moteurs essence jusqu'à 8,0 L et diesel jusqu'à 6,0 L, même avec batterie complètement à plat.",
    keyMetrics: [
      { label: "Courant de crête", value: "2000 A (12 V)" },
      { label: "Motorisations max", value: "Essence 8,0 L / Diesel 6,0 L" },
      { label: "Éclairage", value: "Lampe LED 400 lumens (7 modes)" },
      { label: "Sécurité", value: "UltraSafe anti-étincelles & polarité" },
    ],
    pros: [
      "Puissance de 2000 A capable de lancer des moteurs diesel jusqu'à 6,0 L",
      "Annoncé efficace même sur une batterie complètement à plat",
      "Technologie UltraSafe anti-étincelles et protection inversion de polarité",
      "Lampe LED puissante de 400 lumens à 7 modes + recharge smartphones/tablettes",
    ],
    cons: [
      "Plus lourd et plus volumineux que le GB40 : se range plutôt dans le coffre",
      "Budget environ deux fois supérieur à un booster compact 1000 A",
    ],
    chooseIf:
      "Vous avez un gros diesel, un utilitaire, un camping-car ou affrontez des hivers rigoureux où la réserve de puissance fait la différence au premier coup de clé.",
    avoidIf:
      "Vous conduisez uniquement une petite citadine essence et cherchez le format le plus léger possible.",
    technicalAnalysis: [
      "Le NOCO Boost HD GB70 double la mise par rapport au GB40 avec 2000 A en 12 V. Sur le terrain, cette réserve supplémentaire se traduit par une capacité annoncée jusqu'à 8,0 L en essence et surtout 6,0 L en diesel, y compris lorsque la batterie d'origine est complètement à plat.",
      "Au-delà de la puissance brute, on retrouve l'architecture sécurisée UltraSafe (anti-étincelles et anti-inversion de polarité) ainsi que des pinces robustes prévues pour encaisser de forts appels de courant. Sa lampe LED de 400 lumens à 7 modes (dont SOS et stroboscope) devient un véritable outil de dépannage nocturne au bord de la route.",
      "C'est le booster à privilégier si vous possédez un SUV diesel, un fourgon, un véhicule agricole léger ou si vous voulez simplement une marge de sécurité maximale en montagne l'hiver.",
    ],
    fullSpecs: [
      { label: "Référence", value: "NOCO Boost HD GB70" },
      { label: "Tension & courant", value: "12 V — 2000 A" },
      { label: "Cylindrée max essence", value: "Jusqu'à 8,0 L" },
      { label: "Cylindrée max diesel", value: "Jusqu'à 6,0 L" },
      { label: "Batterie à plat", value: "Démarrage annoncé même batterie complètement à plat" },
      { label: "Éclairage", value: "Lampe LED 400 lumens, 7 modes" },
      { label: "Fonctions annexes", value: "Recharge smartphones et tablettes, UltraSafe" },
    ],
    idealProfile:
      "Propriétaire de gros diesel, SUV, utilitaire ou camping-car recherchant une réserve de démarrage maximale par temps froid.",
    authorVerdict:
      "Le NOCO GB70 est le booster de référence pour les diesels exigeants et les conditions hivernales difficiles, avec une finition et une sécurité au-dessus du lot.",
    relatedGuideSlug: "meilleur-booster-batterie-voiture-diesel",
    relatedGuideTitle: "Meilleur booster de batterie pour voiture diesel en hiver",
    faq: [
      {
        question: "Vaut-il mieux le NOCO GB40 ou le GB70 pour un SUV diesel 2.0 ou 3.0 L ?",
        answer:
          "Un 2.0 L démarre avec le GB40 dans des conditions normales, mais dès qu'on approche 2.5–3.0 L diesel ou que le véhicule stationne dehors par températures négatives, le GB70 apporte une marge de puissance nettement plus confortable.",
      },
      {
        question: "La lampe LED du GB70 est-elle réellement utile en dépannage ?",
        answer:
          "Avec 400 lumens et 7 modes, elle éclaire largement un compartiment moteur de nuit ou permet de signaler un arrêt d'urgence.",
      },
      {
        question: "Le GB70 peut-il recharger un téléphone ou une tablette ?",
        answer:
          "Oui, il intègre une sortie USB pour recharger smartphones et tablettes en cas d'urgence routière.",
      },
    ],
    publishedAt: "2026-12-14",
    updatedAt: "2026-12-14",
  },
  {
    slug: "wolfbox-4000a-booster-compresseur",
    name: "WOLFBOX Booster Batterie Voiture 4000A, 88,8Wh avec Compresseur Air 160 PSI",
    shortName: "WOLFBOX 4000A (Booster + Compresseur)",
    brand: "WOLFBOX",
    category: "boosters-batterie",
    badge: "Meilleur 2-en-1 coffre",
    budgetRange: "Entre 150 € et 190 €",
    budgetBucket: "150-300",
    filterTag: "combo-compresseur",
    amazonUrl: "https://link.amazon/B07G4CQ8Q",
    image: "/images/wolfbox-4000a-booster-compresseur.webp",
    imageAlt: "Booster de batterie multifonction avec flexible de compresseur d'air 160 PSI et pinces 12V",
    summary:
      "Appareil 2-en-1 réunissant un booster de démarrage 12V 4000 A (88,8 Wh, moteurs essence et diesel jusqu'à 10 L), un compresseur d'air 160 PSI, une charge rapide 65 W et un grand écran LED.",
    keyMetrics: [
      { label: "Puissance démarrage", value: "4000 A · 88,8 Wh (Essence / Diesel ≤ 10 L)" },
      { label: "Compresseur intégré", value: "Pompe à air 160 PSI (BAR/PSI/KPA)" },
      { label: "Charge rapide", value: "Charge rapide 65 W" },
      { label: "Affichage", value: "Grand écran LED numérique" },
    ],
    pros: [
      "Combine deux indispensables du coffre (booster 4000 A + gonfleur 160 PSI) dans un seul boîtier",
      "Batterie haute capacité 88,8 Wh annoncée pour moteurs essence et diesel jusqu'à 10 L",
      "Charge rapide 65 W nettement plus rapide que les modèles 18–45 W classiques",
      "Grand écran LED très lisible affichant la pression (BAR, PSI, KPA, Kg/cm²) et le niveau de batterie",
    ],
    cons: [
      "Plus encombrant et plus cher qu'un booster simple : pensé pour le coffre plutôt que la boîte à gants",
      "Si la batterie interne est sollicitée pour gonfler plusieurs pneus, penser à la recharger pour garder de la réserve de démarrage",
    ],
    chooseIf:
      "Vous voulez un seul équipement tout-en-un puissant dans le coffre capable à la fois de démarrer une voiture en panne de batterie (4000 A / 88,8 Wh) et de regonfler un pneu jusqu'à 160 PSI.",
    avoidIf:
      "Vous préférez deux appareils séparés (un booster ultra-compact + un gonfleur dédié) ou un budget plus serré sous 120 €.",
    technicalAnalysis: [
      "Le WOLFBOX 4000A adopte une approche tout-en-un très complète : réunir un booster de batterie 12V annoncé à 4000 A (batterie interne 88,8 Wh, moteurs essence et diesel jusqu'à 10 L) et un compresseur d'air 160 PSI dans un seul bloc. Pour un conducteur qui ne veut pas multiplier les câbles et boîtiers dans le coffre, ce format évite d'oublier l'un des deux outils le jour où l'on en a besoin.",
      "La charge rapide 65 W constitue un vrai point fort au quotidien : elle réduit fortement le temps nécessaire pour remettre les 88,8 Wh à 100 % et permet de dépanner des appareils mobiles exigeants. Le grand écran LED en façade affiche clairement la pression en BAR, PSI, KPA ou Kg/cm² ainsi que le mode sélectionné.",
      "Un réflexe simple à adopter avec tout appareil 2-en-1 : après avoir utilisé le compresseur sur plusieurs pneus, rechargez le bloc afin qu'il conserve sa capacité maximale si vous devez démarrer un moteur froid par la suite.",
    ],
    fullSpecs: [
      { label: "Référence", value: "WOLFBOX 4000A (88,8 Wh)" },
      { label: "Puissance démarrage", value: "4000 A annoncés (12 V)" },
      { label: "Capacité batterie", value: "88,8 Wh" },
      { label: "Motorisations annoncées", value: "Essence 10 L / Diesel 10 L" },
      { label: "Compresseur intégré", value: "160 PSI avec grand écran LED" },
      { label: "Recharge rapide", value: "Charge rapide 65 W" },
      { label: "Format", value: "2-en-1 Booster + Gonfleur portable" },
    ],
    idealProfile:
      "Automobiliste cherchant un kit d'urgence unique et puissant dans le coffre pour gérer aussi bien une batterie déchargée qu'une baisse de pression de pneu.",
    authorVerdict:
      "Le WOLFBOX 4000A séduit par sa réserve 88,8 Wh, sa charge rapide 65 W et sa polyvalence 2-en-1 (4000 A + 160 PSI) très lisible sur écran LED.",
    relatedGuideSlug: "meilleur-booster-batterie-voiture-diesel",
    relatedGuideTitle: "Meilleur booster de batterie pour voiture diesel en hiver",
    faq: [
      {
        question: "Le compresseur intégré du WOLFBOX 4000A suffit-il pour les pneus de voiture ?",
        answer:
          "Oui, avec une capacité maximale de 160 PSI (environ 11 bar) et un affichage en BAR/PSI sur écran LED, il couvre sans difficulté la pression des pneus de voiture, moto, vélo et ballons.",
      },
      {
        question: "Peut-on recharger le WOLFBOX 4000A rapidement ?",
        answer:
          "Oui, la fiche constructeur indique une charge rapide 65 W adaptée à sa batterie interne de 88,8 Wh.",
      },
      {
        question: "Quel avantage face à un NOCO GB40 + un compresseur Xiaomi séparés ?",
        answer:
          "Le WOLFBOX 4000A regroupe les deux usages dans un seul bloc avec une grosse réserve 88,8 Wh et une charge 65 W, au prix d'un boîtier plus volumineux qu'un appareil dédié.",
      },
    ],
    publishedAt: "2026-12-22",
    updatedAt: "2026-12-22",
  },
  {
    slug: "ctek-mxs-5-0",
    name: "CTEK MXS 5.0 Chargeur de Batterie 12V 5A, Voiture & Moto, AGM",
    shortName: "CTEK MXS 5.0",
    brand: "CTEK",
    category: "chargeurs-batterie",
    badge: "Référence entretien 12V / AGM",
    budgetRange: "Entre 65 € et 100 €",
    budgetBucket: "60-150",
    filterTag: "5a-polyvalent",
    amazonUrl: "https://link.amazon/B0dH4DzGm",
    image: "/images/ctek-mxs-5-0.webp",
    imageAlt: "Chargeur mainteneur de batterie 12V 5A gris et noir relié à une batterie sur établi",
    summary:
      "Chargeur et mainteneur de charge automatique 12 V 5 A pour voiture et moto, doté d'une option AGM, d'une compensation de température et d'un mode reconditionnement.",
    keyMetrics: [
      { label: "Tension & intensité", value: "12 V — 5 A" },
      { label: "Compatibilité", value: "Voiture, Moto, batteries AGM" },
      { label: "Fonctions clés", value: "Compensation thermique & Recond" },
      { label: "Fonctionnement", value: "Entièrement automatique (maintien)" },
    ],
    pros: [
      "Cycle entièrement automatique avec maintien de charge longue durée sans surveillance",
      "Option dédiée AGM adaptée aux véhicules modernes Start-Stop",
      "Mode Recond (reconditionnement) et compensation de température intégrée",
      "Double profil voiture et moto dans un boîtier compact et simple à lire",
    ],
    cons: [
      "Limité aux batteries 12 V plomb/AGM (pas de mode 6 V ni Lithium LiFePO4)",
      "Intensité de 5 A plus lente qu'un 10 A sur les très grosses batteries de camping-car",
    ],
    chooseIf:
      "Vous cherchez un chargeur mainteneur 12 V ultra-éprouvé pour entretenir une voiture (y compris AGM/Start-Stop) et une moto tout l'hiver.",
    avoidIf:
      "Vous avez besoin de charger des batteries 6 V, des batteries Lithium LiFePO4 ou de recharger deux fois plus vite une très grosse batterie (voir NOCO GENIUS10).",
    technicalAnalysis: [
      "Le CTEK MXS 5.0 est une valeur sûre de l'entretien batterie depuis des années. Son cycle de charge automatique suit plusieurs étapes visibles par voyants lumineux en façade, ce qui permet de savoir d'un coup d'œil où en est la batterie sans menu complexe.",
      "Ses trois atouts techniques clés pour un usage hivernal sont la compensation de température (qui ajuste la tension quand le garage est froid), l'option AGM spécifique aux batteries Start-Stop, et le programme de reconditionnement (Recond) pensé pour les batteries plomb ayant subi une décharge profonde.",
      "Avec 5 A en 12 V, il s'adapte aussi bien aux petites batteries de moto qu'aux batteries automobiles courantes. Sa seule limite face au NOCO GENIUS10 est l'absence de compatibilité 6 V et Lithium LiFePO4.",
    ],
    fullSpecs: [
      { label: "Référence", value: "CTEK MXS 5.0" },
      { label: "Tension", value: "12 V" },
      { label: "Courant de charge", value: "5 A" },
      { label: "Compatibilité", value: "Voiture & Moto — Plomb et AGM" },
      { label: "Fonctions", value: "Compensation de température, Reconditionnement, Mainteneur automatique" },
      { label: "Lithium LiFePO4 / 6 V", value: "Non pris en charge" },
    ],
    idealProfile:
      "Propriétaire de voiture essence/diesel/Start-Stop (AGM) ou de moto souhaitant un chargeur mainteneur 12 V fiable, simple et entièrement automatique.",
    authorVerdict:
      "Simple, fiable et doté d'un vrai mode AGM + reconditionnement, le CTEK MXS 5.0 reste la référence 5 A pour entretenir sa batterie 12 V sur le long terme.",
    relatedGuideSlug: "chargeur-mainteneur-batterie-ctek-vs-noco",
    relatedGuideTitle: "CTEK MXS 5.0 vs NOCO GENIUS10 : quel chargeur mainteneur choisir ?",
    faq: [
      {
        question: "Le CTEK MXS 5.0 est-il compatible avec les batteries Start-Stop AGM ?",
        answer:
          "Oui, il dispose d'une option AGM dédiée ainsi que d'une compensation automatique de température.",
      },
      {
        question: "Peut-on charger une batterie Lithium LiFePO4 avec le CTEK MXS 5.0 ?",
        answer:
          "Non, le MXS 5.0 est conçu pour les batteries 12 V au plomb et AGM. Pour du LiFePO4, orientez-vous vers le NOCO GENIUS10.",
      },
      {
        question: "Peut-on laisser le CTEK MXS 5.0 branché tout l'hiver sur une moto ou une voiture de collection ?",
        answer:
          "Oui, son mode mainteneur entièrement automatique est précisément prévu pour conserver la charge sans surcharger la batterie.",
      },
    ],
    publishedAt: "2026-12-14",
    updatedAt: "2026-12-14",
  },
  {
    slug: "noco-genius10",
    name: "NOCO GENIUS10 10A 6V/12V Chargeur Batterie Voiture et Mainteneur",
    shortName: "NOCO GENIUS10 (10A)",
    brand: "NOCO",
    category: "chargeurs-batterie",
    badge: "Meilleur 10A multi-chimies",
    budgetRange: "Entre 95 € et 125 €",
    budgetBucket: "60-150",
    filterTag: "10a-rapide",
    amazonUrl: "https://link.amazon/B0bC4xRGS",
    image: "/images/noco-genius10.webp",
    imageAlt: "Chargeur intelligent de batterie 10A noir robuste avec pinces sur sol de garage",
    summary:
      "Chargeur et mainteneur intelligent 10 A compatible 6 V et 12 V, couvrant les batteries plomb (AGM, EFB, Start & Stop) et Lithium (LiFePO4), avec récupération dès 1 V.",
    keyMetrics: [
      { label: "Tension & intensité", value: "6 V / 12 V — 10 A" },
      { label: "Chimies supportées", value: "Plomb (AGM, EFB) & Lithium LiFePO4" },
      { label: "Récupération", value: "Dès 1 V (mode forçage)" },
      { label: "Capteur intégré", value: "Capteur thermique automatique" },
    ],
    pros: [
      "Intensité de 10 A : recharge nettement plus rapide que les modèles 5 A sur grosses batteries",
      "Ultra-polyvalent : 6 V et 12 V, Plomb (AGM, EFB, Start & Stop) et Lithium (LiFePO4)",
      "Récupère les batteries profondément déchargées dès 1 V",
      "Capteur thermique intégré ajustant la charge selon la température ambiante",
    ],
    cons: [
      "Budget légèrement supérieur à un chargeur 5 A classique",
      "Un seul bouton de mode : bien vérifier le voyant sélectionné (12 V, AGM, Lithium) avant de lancer la charge",
    ],
    chooseIf:
      "Vous voulez un chargeur rapide 10 A capable d'entretenir aussi bien une voiture Start-Stop (AGM/EFB) qu'un camping-car, une moto, une tondeuse ou une batterie Lithium LiFePO4.",
    avoidIf:
      "Vous cherchez simplement un petit mainteneur 12 V 5 A économique pour une seule citadine.",
    technicalAnalysis: [
      "Le NOCO GENIUS10 joue la carte de la puissance et de la polyvalence maximale. Avec 10 A en sortie, il réduit nettement le temps d'immobilisation pour recharger une grosse batterie de SUV, d'utilitaire, de bateau ou de camping-car, tout en assurant un maintien de charge automatique sûr.",
      "Sa compatibilité étendue le distingue immédiatement : 6 V et 12 V, batteries au plomb (y compris AGM, EFB et Start & Stop) ainsi que Lithium LiFePO4. Il embarque également un capteur thermique qui adapte automatiquement la courbe de charge à la température du garage pour éviter la sous-charge en hiver ou la surcharge en été.",
      "Autre point technique notable : sa capacité annoncée à détecter et récupérer des batteries très fortement déchargées dès 1 V, là où beaucoup de chargeurs automatiques refusent simplement de démarrer.",
    ],
    fullSpecs: [
      { label: "Référence", value: "NOCO GENIUS10" },
      { label: "Tensions supportées", value: "6 V et 12 V" },
      { label: "Intensité de charge", value: "10 A" },
      { label: "Types de batteries", value: "Plomb (AGM, EFB, Start & Stop) et Lithium (LiFePO4)" },
      { label: "Véhicules compatibles", value: "Voiture, moto, scooter, tondeuse, bateau, camping-car" },
      { label: "Fonctions clés", value: "Capteur thermique, récupération dès 1 V, mainteneur automatique" },
    ],
    idealProfile:
      "Foyer multi-véhicules (voiture Start-Stop, moto, camping-car ou batterie LiFePO4) voulant un chargeur 10 A rapide et universel.",
    authorVerdict:
      "Avec ses 10 A, sa compatibilité 6V/12V + AGM + LiFePO4 et sa récupération dès 1 V, le NOCO GENIUS10 est le chargeur mainteneur le plus polyvalent de notre comparatif.",
    relatedGuideSlug: "chargeur-mainteneur-batterie-ctek-vs-noco",
    relatedGuideTitle: "CTEK MXS 5.0 vs NOCO GENIUS10 : quel chargeur mainteneur choisir ?",
    faq: [
      {
        question: "Le NOCO GENIUS10 peut-il charger une batterie Lithium LiFePO4 ?",
        answer:
          "Oui, contrairement au CTEK MXS 5.0, le GENIUS10 intègre un mode spécifique pour les batteries 12 V Lithium (LiFePO4) en plus des batteries plomb, AGM et EFB.",
      },
      {
        question: "Est-ce que 10 A n'est pas trop fort pour une petite batterie de moto ?",
        answer:
          "La fiche NOCO confirme la compatibilité voiture, moto, scooter et tondeuse grâce à la régulation intelligente du chargeur, qui ajuste le courant à l'état de la batterie.",
      },
      {
        question: "Que signifie la récupération dès 1 V ?",
        answer:
          "Lorsqu'une batterie est tombée très bas en tension, beaucoup de chargeurs ne la détectent plus. Le GENIUS10 permet de lancer une charge sur des batteries très déchargées dès 1 V.",
      },
    ],
    publishedAt: "2026-12-14",
    updatedAt: "2026-12-14",
  },
  {
    slug: "xiaomi-air-compressor-2",
    name: "Xiaomi Portable Electric Air Compressor 2 Gonfleur Pneus Voiture 150 PSI",
    shortName: "Xiaomi Air Compressor 2",
    brand: "Xiaomi",
    category: "compresseurs-testeurs",
    badge: "Meilleur gonfleur polyvalent",
    budgetRange: "Entre 35 € et 55 €",
    budgetBucket: "moins-60",
    filterTag: "modes-prereglables",
    amazonUrl: "https://link.amazon/B09fnpiXX",
    image: "/images/xiaomi-air-compressor-2.webp",
    imageAlt: "Compresseur de pneu sans fil noir minimaliste posé près d'une roue de voiture",
    summary:
      "Gonfleur de pneus sans fil 150 PSI compact à 6 modes préréglés (voiture, moto, vélo, scooter, ballon) avec arrêt automatique et moteur 25 % plus rapide.",
    keyMetrics: [
      { label: "Pression max", value: "150 PSI (~10,3 bar)" },
      { label: "Modes", value: "6 modes préréglés + arrêt auto" },
      { label: "Vitesse annoncée", value: "Pneu à plat en 8 min (+25 %)" },
      { label: "Usages", value: "Voiture, moto, vélo, scooter, ballons" },
    ],
    pros: [
      "6 modes préréglés qui simplifient l'ajustement de pression selon le véhicule",
      "Arrêt automatique précis à la pression cible programmée",
      "Format type cadenas ultra-propre avec rangement du flexible en boucle",
      "Moteur annoncé 25 % plus rapide que la génération précédente",
    ],
    cons: [
      "Un peu plus cher que les modèles d'entrée de gamme comme l'AstroAI",
      "Chauffe naturellement au niveau de l'embout après plusieurs pneus consécutifs",
    ],
    chooseIf:
      "Vous voulez un compresseur sans fil bien fini avec 6 modes préréglés pour vérifier facilement la pression de votre voiture, vélo ou moto à froid.",
    avoidIf:
      "Vous cherchez le tarif le plus bas possible pour un gonfleur de dépannage occasionnel (voir AstroAI 150 PSI).",
    technicalAnalysis: [
      "Le Xiaomi Portable Electric Air Compressor 2 reprend le format compact qui a fait le succès de la première génération, tout en embarquant un moteur annoncé 25 % plus rapide et une capacité de 150 PSI. Il est annoncé capable de regonfler un pneu de voiture à plat en 8 minutes, et surtout d'ajuster rapidement la pression de quatre pneus à froid avant un départ sur autoroute.",
      "Son ergonomie repose sur 6 modes préréglés (voiture, moto, vélo, scooter électrique, ballon et mode libre) associés à un arrêt automatique dès que la pression choisie est atteinte. Le flexible qui se replie en boucle sur le haut du boîtier protège le raccord et facilite le rangement dans une boîte à gants ou un bac de coffre.",
      "C'est un outil de prévention très rentable : maintenir la bonne pression à froid évite l'usure prématurée des pneus, limite la surconsommation et règle en deux minutes les alertes TPMS hivernales.",
    ],
    fullSpecs: [
      { label: "Référence", value: "Xiaomi Portable Electric Air Compressor 2" },
      { label: "Pression maximale", value: "150 PSI" },
      { label: "Modes intégrés", value: "6 modes préréglés" },
      { label: "Arrêt automatique", value: "Oui, à la pression cible" },
      { label: "Temps annoncé", value: "Gonflage d'un pneu à plat en 8 minutes" },
      { label: "Compatibilité", value: "Voitures, motos, vélos, scooters, ballons" },
    ],
    idealProfile:
      "Automobiliste et cycliste cherchant un gonfleur sans fil compact, rapide et intuitif grâce aux 6 modes préréglés.",
    authorVerdict:
      "Compact, rapide et très intuitif avec ses 6 modes préréglés, le Xiaomi Air Compressor 2 est l'outil idéal pour contrôler ses pneus à froid sans dépendre d'une station-service.",
    relatedGuideSlug: "meilleur-compresseur-pneu-portable-sans-fil",
    relatedGuideTitle: "Meilleur compresseur de pneu portable sans fil (150 PSI)",
    faq: [
      {
        question: "Le Xiaomi Air Compressor 2 s'arrête-t-il tout seul à la bonne pression ?",
        answer:
          "Oui, une fois la pression cible réglée (ou sélectionnée via l'un des 6 modes), le gonfleur coupe automatiquement le moteur dès qu'elle est atteinte.",
      },
      {
        question: "Peut-on l'utiliser sur des vélos et des ballons en plus de la voiture ?",
        answer:
          "Oui, il propose 6 modes préréglés couvrant voiture, moto, vélo, scooter et ballons, avec une pression max de 150 PSI.",
      },
      {
        question: "Combien de temps faut-il pour ajuster 0,2 ou 0,3 bar sur un pneu ?",
        answer:
          "Un simple appoint de pression de quelques dixièmes de bar ne prend généralement qu'une trentaine de secondes par roue, le temps de 8 minutes étant annoncé pour un pneu complètement à plat.",
      },
    ],
    publishedAt: "2026-12-14",
    updatedAt: "2026-12-14",
  },
  {
    slug: "astroai-compresseur-sans-fil",
    name: "AstroAI Gonfleur Pneus Voiture Sans Fil Compresseur à Air Portatif 150 PSI",
    shortName: "AstroAI 150 PSI Sans Fil",
    brand: "AstroAI",
    category: "compresseurs-testeurs",
    badge: "Meilleur gonfleur petit budget",
    budgetRange: "Moins de 35 €",
    budgetBucket: "moins-60",
    filterTag: "petit-budget",
    amazonUrl: "https://link.amazon/B00KyMMX3",
    image: "/images/astroai-compresseur-sans-fil.webp",
    imageAlt: "Petit compresseur de pneu sans fil noir à accent orange avec flexible et pochette sur établi",
    summary:
      "Compresseur portatif sans fil 150 PSI ultra-compact à budget serré, équipé d'un double affichage numérique TrueGauge (pression cible et réelle) et d'un arrêt automatique.",
    keyMetrics: [
      { label: "Pression max", value: "150 PSI (~10,3 bar)" },
      { label: "Affichage", value: "Écran TrueGauge (cible + réelle)" },
      { label: "Sécurité", value: "Arrêt automatique programmé" },
      { label: "Format", value: "Compact + pochette incluse" },
    ],
    pros: [
      "Budget très accessible pour un compresseur sans fil 150 PSI",
      "Écran numérique TrueGauge affichant à la fois la pression cible et la pression mesurée",
      "Arrêt automatique à la pression programmée",
      "Livré avec flexible détachable, câble USB et pochette de rangement",
    ],
    cons: [
      "Moins rapide sur un gonflage complet depuis zéro qu'un compresseur filaire d'atelier",
      "Flexible vissable séparé à ne pas égarer (bien le laisser dans la pochette)",
    ],
    chooseIf:
      "Vous voulez un gonfleur sans fil compact et économique avec arrêt automatique pour vérifier et ajuster vos pneus de voiture, moto ou vélo à domicile.",
    avoidIf:
      "Vous recherchez le format monobloc à flexible intégré et les 6 modes préréglés du Xiaomi Air Compressor 2.",
    technicalAnalysis: [
      "L'AstroAI 150 PSI sans fil va droit à l'essentiel : offrir un manomètre numérique clair et un gonflage autonome jusqu'à 150 PSI dans la tranche budgétaire la plus accessible du marché. Son écran TrueGauge affiche en grand la pression en cours et la consigne souhaitée, ce qui évite toute erreur de lecture en plein jour comme dans un garage peu éclairé.",
      "Sa polyvalence couvre les appoints de pression sur pneus de voiture, moto, vélo et ballons. La pochette souple incluse permet de regrouper le bloc, le câble de charge USB et le flexible pour garder le coffre propre.",
      "Face au Xiaomi Air Compressor 2, il s'impose par son tarif plus doux et sa lisibilité directe à double affichage, ce qui en fait un excellent premier équipement pour équiper une seconde voiture.",
    ],
    fullSpecs: [
      { label: "Référence", value: "AstroAI Compresseur Sans Fil 150 PSI" },
      { label: "Pression maximale", value: "150 PSI" },
      { label: "Écran", value: "Écran numérique TrueGauge double lecture" },
      { label: "Arrêt automatique", value: "Oui" },
      { label: "Accessoires visibles", value: "Flexible d'air, câble de charge USB, pochette de rangement" },
      { label: "Compatibilité", value: "Voitures, motos, vélos, ballons" },
    ],
    idealProfile:
      "Conducteur souhaitant équiper son coffre ou une deuxième voiture d'un gonfleur sans fil précis à petit budget.",
    authorVerdict:
      "Difficile de faire plus accessible pour un gonfleur sans fil 150 PSI à arrêt automatique : l'AstroAI remplit parfaitement son rôle d'appoint régulier à froid.",
    relatedGuideSlug: "meilleur-compresseur-pneu-portable-sans-fil",
    relatedGuideTitle: "Meilleur compresseur de pneu portable sans fil (150 PSI)",
    faq: [
      {
        question: "L'AstroAI sans fil affiche-t-il la pression en temps réel pendant le gonflage ?",
        answer:
          "Oui, son écran numérique TrueGauge affiche à la fois la pression cible réglée et la pression mesurée en direct jusqu'à l'arrêt automatique.",
      },
      {
        question: "Quelle différence principale entre l'AstroAI 150 PSI et le Xiaomi Air Compressor 2 ?",
        answer:
          "Les deux montent à 150 PSI avec arrêt automatique. L'AstroAI se distingue par son budget inférieur et son double affichage simultané, tandis que le Xiaomi propose un flexible repliable intégré et 6 modes préréglés.",
      },
      {
        question: "Faut-il le brancher sur l'allume-cigare pour qu'il fonctionne ?",
        answer:
          "Non, il fonctionne sur batterie interne sans fil et se recharge via son câble USB.",
      },
    ],
    publishedAt: "2026-12-14",
    updatedAt: "2026-12-14",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: CategorySlug): Product[] {
  return PRODUCTS.filter((p) => p.category === category);
}

export function getAllProductSlugs(): string[] {
  return PRODUCTS.map((p) => p.slug);
}
