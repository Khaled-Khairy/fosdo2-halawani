import { memo } from "react";
import type { Category, CurrencyConfig } from "../types/menu";
import { ProductCard } from "./ProductCard";

interface CategorySectionProps {
  category: Category;
  currency: CurrencyConfig;
  fallbackImage: string;
}

function PistachioMotif() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M20 5C14 12 11 19 12 26C15 28 18 27 20 23C22 27 25 28 28 26C29 19 26 12 20 5Z"
        fill="var(--brand-gold)"
        fillOpacity="0.85"
      />
      <path
        d="M19 12C15 17 14 22 15 26C17 27 18 26 20 23C20 18 20 15 19 12Z"
        fill="var(--brand-forest)"
      />
    </svg>
  );
}

export const CategorySection = memo(function CategorySection({
  category,
  currency,
  fallbackImage,
}: CategorySectionProps) {
  const gridClassName =
    category.products.length === 3
      ? "product-grid product-grid--three"
      : "product-grid";

  return (
    <section
      id={category.id}
      className="category-section"
      aria-labelledby={`heading-${category.id}`}
    >
      <header className="category-header">
        <div className="category-divider">
          <span className="category-divider-line" />
          <PistachioMotif />
          <span className="category-divider-line" />
        </div>

        <h2 id={`heading-${category.id}`} className="category-title">
          {category.name}
        </h2>

        {category.nameEn ? (
          <p className="category-title-en">{category.nameEn}</p>
        ) : null}

        {category.description ? (
          <p className="category-description">{category.description}</p>
        ) : null}
      </header>

      <div className={gridClassName}>
        {category.products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            currency={currency}
            defaultUnit={category.defaultUnit}
            fallbackImage={fallbackImage}
          />
        ))}
      </div>
    </section>
  );
});
