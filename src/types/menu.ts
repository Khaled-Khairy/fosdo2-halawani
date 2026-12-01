/**
 * Menu data contracts for FOSDO2.
 *
 * Product and brand images live under `public/images/` and are referenced by
 * root-relative local paths (e.g. `/images/products/...`). Missing image files
 * fall back gracefully at render time to `brand.fallbackImage`.
 */

export interface HeroInfo {
  badge: string;
  title: string;
  subtitle: string;
  body: string;
  image: string;
  captionTitle: string;
  captionSubtitle: string;
  captionChip: string;
}

export interface BrandContact {
  /** Official Facebook page URL */
  facebookUrl?: string;
  /** Arabic label for the Facebook page link */
  facebookLabel?: string;
  /** WhatsApp phone number in international format (e.g. "201001234567") */
  whatsappNumber?: string;
  /** Arabic label for the WhatsApp order link */
  whatsappLabel?: string;
}

export interface BrandInfo {
  /** Primary Arabic brand name */
  name: string;
  /** Secondary English / Latin brand name */
  nameEn?: string;
  /** Arabic tagline */
  tagline: string;
  /** Optional English tagline */
  taglineEn?: string;
  /** Local path to the brand logo */
  logo: string;
  /** Optional local path to the hero showcase image */
  heroImage?: string;
  /** Optional structured hero showcase details */
  hero?: HeroInfo;
  /** Optional social and order contact links */
  contact?: BrandContact;
  /** Local fallback image used when a product photo is missing or fails to load */
  fallbackImage: string;
  /** Operating hours summary */
  hours?: string;
}

export type CurrencyPosition = "before" | "after";

export interface CurrencyConfig {
  /** ISO 4217 currency code (e.g. "EGP") */
  code: string;
  /** Display symbol (e.g. "ج.م") */
  symbol: string;
  /** Full Arabic currency label (e.g. "جنيه") */
  label: string;
  /** Placement of currency symbol relative to the numeric amount */
  position: CurrencyPosition;
  /** Locale used to format numeric prices */
  locale?: string;
}

export interface ProductDetails {
  primary: string;
  secondary: string;
  icon?: "utensils" | "sparkles" | "layers" | "gift";
}

export interface Product {
  /** Globally unique string identifier */
  id: string;
  /** Arabic product name */
  name: string;
  /** Numeric price in the configured currency */
  price: number;
  /** Local image path (relative to `public/`) */
  image: string;
  /** Availability flag; false items are excluded from customer-facing views */
  available: boolean;
  /** Optional English name for bilingual Stitch cards */
  nameEn?: string;
  /** Optional Arabic product description */
  description?: string;
  /** Optional unit override (e.g. "قطعة", "كيلو") */
  unit?: string;
  /** Optional numeric price for a dozen (e.g. gateaux boxes) */
  dozenPrice?: number;
  /** Optional unit label corresponding to `dozenPrice` */
  dozenUnit?: string;
  /** Optional floating badge label on the card media */
  badge?: string;
  /** Optional bottom detail chips matching Stitch card layout */
  details?: ProductDetails;
  /** Optional tags for filtering, badges, or dietary metadata */
  tags?: string[];
  /** Optional serving estimate shown in table mode */
  serves?: string;
}

export interface TableShowcaseCard {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  /** Renders subtitle with price-tag gold emphasis */
  isPriceSubtitle?: boolean;
}

export interface CategoryTableConfig {
  /** Small pill badge above the table title */
  badge: string;
  /** Table panel headline */
  title: string;
  /** Descriptive note explaining cake customization/fillings */
  subtitle: string;
  /** Header label for the size/variant column */
  sizeColumnLabel: string;
  /** Optional header label for the servings column */
  servesColumnLabel?: string;
  /** Header label for the price column */
  priceColumnLabel: string;
  /** Optional side-by-side showcase cards paired with the table */
  showcase?: TableShowcaseCard[];
}

export type CategoryDisplayMode = "grid" | "table";

export interface Category {
  /** Unique string identifier */
  id: string;
  /** Arabic category name */
  name: string;
  /** Products belonging to this category */
  products: Product[];
  /** Optional English category name */
  nameEn?: string;
  /** Optional Arabic description */
  description?: string;
  /** Default pricing unit shared by products in this category */
  defaultUnit?: string;
  /** Visual presentation mode ("grid" by default, or "table" for size matrices) */
  displayMode?: CategoryDisplayMode;
  /** Configuration used when `displayMode` is `"table"` */
  tableConfig?: CategoryTableConfig;
}

export interface FooterInfo {
  summary: string;
  hoursTitle: string;
  hoursDetail: string;
  serviceNote: string;
  contactTitle: string;
  address?: string;
  copyright: string;
  credit: string;
}

export interface MenuData {
  brand: BrandInfo;
  currency: CurrencyConfig;
  categories: Category[];
  footer?: FooterInfo;
}
