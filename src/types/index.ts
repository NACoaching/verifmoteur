export type CategorySlug =
  | "valises-obd2-ecran"
  | "boitiers-obd2-bluetooth"
  | "boosters-batterie"
  | "chargeurs-batterie"
  | "compresseurs-testeurs";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  slug: string;
  name: string;
  shortName: string;
  brand: string;
  category: CategorySlug;
  badge: string;
  budgetRange: string;
  budgetBucket: "moins-60" | "60-150" | "150-300" | "plus-300";
  filterTag: string;
  amazonUrl: string;
  image: string;
  imageAlt: string;
  summary: string;
  keyMetrics: ProductSpec[];
  pros: string[];
  cons: string[];
  chooseIf: string;
  avoidIf: string;
  technicalAnalysis: string[];
  fullSpecs: ProductSpec[];
  idealProfile: string;
  authorVerdict: string;
  relatedGuideSlug: string;
  relatedGuideTitle: string;
  faq: FaqItem[];
  publishedAt: string;
  updatedAt: string;
}

export interface CategoryInfo {
  slug: CategorySlug;
  name: string;
  shortTitle: string;
  metaTitle: string;
  metaDescription: string;
  heroIntro: string;
  image: string;
  imageAlt: string;
  filterLabel: string;
  filterOptions: { value: string; label: string }[];
  buyingGuideTitle: string;
  buyingCriteria: { title: string; detail: string }[];
  relatedGuides: { slug: string; anchor: string }[];
  faq: FaqItem[];
  updatedAt: string;
}

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface GuideComparisonRow {
  productSlug: string;
  role: string;
  criterion1: string;
  criterion2: string;
  criterion3: string;
  budgetRange: string;
}

export interface GuideReferenceTable {
  heading: string;
  intro?: string;
  headers: string[];
  rows: string[][];
  note?: string;
}

export interface Guide {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: CategorySlug;
  isInformational?: boolean;
  publishedAt: string;
  updatedAt: string;
  readingTime: string;
  image: string;
  imageAlt: string;
  answerFirstLabel?: string;
  answerFirst: string;
  tableHeaders: [string, string, string];
  comparisonRows: GuideComparisonRow[];
  featuredProductSlugs: string[];
  referenceTable?: GuideReferenceTable;
  sections: GuideSection[];
  internalLinks: { href: string; anchor: string }[];
  faq: FaqItem[];
}
