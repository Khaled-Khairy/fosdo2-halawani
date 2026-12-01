import rawMenu from "./menu.json";
import type {
  Category,
  CurrencyConfig,
  MenuData,
  Product,
} from "../types/menu";

const numberFormatters = new Map<string, Intl.NumberFormat>();

function getNumberFormatter(locale: string): Intl.NumberFormat {
  let formatter = numberFormatters.get(locale);
  if (!formatter) {
    formatter = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });
    numberFormatters.set(locale, formatter);
  }
  return formatter;
}

function assertValidPrice(value: unknown, label: string): asserts value is number {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
    throw new Error(`Invalid numeric price for ${label}`);
  }
}

function assertValidMenuData(data: unknown): MenuData {
  if (!data || typeof data !== "object") {
    throw new Error("Menu data must be an object");
  }

  const candidate = data as Record<string, unknown>;
  const brand = candidate.brand as Record<string, unknown> | undefined;
  const currency = candidate.currency as Record<string, unknown> | undefined;
  const categories = candidate.categories;

  if (!brand || typeof brand.name !== "string" || typeof brand.fallbackImage !== "string") {
    throw new Error("Menu data is missing valid brand information");
  }

  if (
    !currency ||
    typeof currency.code !== "string" ||
    typeof currency.symbol !== "string" ||
    (currency.position !== "before" && currency.position !== "after")
  ) {
    throw new Error("Menu data is missing valid currency configuration");
  }

  if (!Array.isArray(categories)) {
    throw new Error("Menu data categories must be an array");
  }

  const categoryIds = new Set<string>();
  const productIds = new Set<string>();

  for (const cat of categories) {
    if (!cat || typeof cat !== "object") {
      throw new Error("Invalid category entry");
    }
    const categoryRecord = cat as Record<string, unknown>;
    if (typeof categoryRecord.id !== "string" || categoryRecord.id.trim() === "") {
      throw new Error("Category must have a non-empty string id");
    }
    if (categoryIds.has(categoryRecord.id)) {
      throw new Error(`Duplicate category id: "${categoryRecord.id}"`);
    }
    categoryIds.add(categoryRecord.id);

    if (typeof categoryRecord.name !== "string" || !Array.isArray(categoryRecord.products)) {
      throw new Error(`Invalid category structure for "${categoryRecord.id}"`);
    }
    if (
      categoryRecord.displayMode !== undefined &&
      categoryRecord.displayMode !== "grid" &&
      categoryRecord.displayMode !== "table"
    ) {
      throw new Error(`Invalid displayMode for category "${categoryRecord.id}"`);
    }

    for (const prod of categoryRecord.products) {
      if (!prod || typeof prod !== "object") {
        throw new Error(`Invalid product entry in category "${categoryRecord.id}"`);
      }
      const productRecord = prod as Record<string, unknown>;
      if (typeof productRecord.id !== "string" || productRecord.id.trim() === "") {
        throw new Error(`Product in "${categoryRecord.id}" must have a non-empty string id`);
      }
      if (productIds.has(productRecord.id)) {
        throw new Error(`Duplicate product id: "${productRecord.id}"`);
      }
      productIds.add(productRecord.id);

      if (typeof productRecord.name !== "string") {
        throw new Error(`Product "${productRecord.id}" must have a string name`);
      }
      assertValidPrice(productRecord.price, `product "${productRecord.id}"`);
      if (productRecord.dozenPrice !== undefined) {
        assertValidPrice(productRecord.dozenPrice, `product "${productRecord.id}" dozenPrice`);
      }
      if (typeof productRecord.image !== "string") {
        throw new Error(`Product "${productRecord.id}" must have a string image path`);
      }
      if (typeof productRecord.available !== "boolean") {
        throw new Error(`Product "${productRecord.id}" must have a boolean available flag`);
      }
    }
  }

  return data as MenuData;
}

/** Validated menu dataset imported from `src/data/menu.json`. */
export const menu: MenuData = assertValidMenuData(rawMenu);

/** Returns only products marked `available: true` within a category. */
export function getAvailableProducts(category: Category): Product[] {
  return category.products.filter((product) => product.available);
}

/**
 * Returns customer-facing categories with unavailable products removed.
 * Categories with no remaining available products are omitted.
 */
export function getVisibleCategories(categories: readonly Category[]): Category[] {
  return categories
    .map((category) => ({
      ...category,
      products: getAvailableProducts(category),
    }))
    .filter((category) => category.products.length > 0);
}

/** Formats a numeric price according to the menu currency configuration. */
export function formatPrice(amount: number, currency: CurrencyConfig): string {
  const formattedNumber = currency.locale
    ? getNumberFormatter(currency.locale).format(amount)
    : String(amount);

  return currency.position === "before"
    ? `${currency.symbol} ${formattedNumber}`
    : `${formattedNumber} ${currency.symbol}`;
}

/** Returns a usable local image path, falling back when the path is empty. */
export function resolveMenuImage(
  imagePath: string | undefined,
  fallbackImage: string,
): string {
  const trimmed = imagePath?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : fallbackImage;
}

/** Builds a clean `https://wa.me/<digits>` URL when a WhatsApp number is configured. */
export function buildWhatsAppUrl(phone?: string): string | null {
  const digits = phone?.replace(/\D/g, "");
  return digits ? `https://wa.me/${digits}` : null;
}

/** Returns a sanitized http(s) URL or null if empty/invalid. */
export function resolveExternalUrl(url?: string): string | null {
  const trimmed = url?.trim();
  if (!trimmed) {
    return null;
  }
  return /^https?:\/\//i.test(trimmed) ? trimmed : null;
}
