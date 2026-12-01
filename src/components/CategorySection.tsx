import { memo } from "react";
import { formatPrice } from "../data/menu";
import type { Category, CurrencyConfig, Product } from "../types/menu";
import { MenuImage } from "./MenuImage";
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

interface TorteTableChunkProps {
  products: Product[];
  currency: CurrencyConfig;
  sizeColumnLabel: string;
  servesColumnLabel?: string;
  priceColumnLabel: string;
  showServesCol: boolean;
  hideHeaderOnMobile?: boolean;
}

function TorteTableChunk({
  products,
  currency,
  sizeColumnLabel,
  servesColumnLabel,
  priceColumnLabel,
  showServesCol,
  hideHeaderOnMobile = false,
}: TorteTableChunkProps) {
  return (
    <table className="torte-table">
      <thead className={hideHeaderOnMobile ? "torte-thead--split" : undefined}>
        <tr>
          <th scope="col">{sizeColumnLabel}</th>
          {showServesCol ? <th scope="col">{servesColumnLabel}</th> : null}
          <th scope="col" className="torte-table-price-col">
            {priceColumnLabel}
          </th>
        </tr>
      </thead>
      <tbody>
        {products.map((product) => (
          <tr key={product.id}>
            <td>
              <span className="torte-size-name">{product.name}</span>
            </td>
            {showServesCol ? (
              <td className="torte-serves-cell">{product.serves ?? ""}</td>
            ) : null}
            <td className="torte-table-price-col">
              <span className="torte-price-value">
                {formatPrice(product.price, currency)}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export const CategorySection = memo(function CategorySection({
  category,
  currency,
  fallbackImage,
}: CategorySectionProps) {
  const isTableMode =
    category.displayMode === "table" && Boolean(category.tableConfig);
  const gridClassName =
    category.products.length === 3 || category.products.length === 6
      ? "product-grid product-grid--three"
      : "product-grid";

  const showServesCol = Boolean(
    category.tableConfig?.servesColumnLabel &&
      category.products.some((product) => Boolean(product.serves)),
  );
  const showcaseCards = category.tableConfig?.showcase ?? [];

  const shouldSplitTable = category.products.length > 7;
  const midpoint = shouldSplitTable
    ? Math.ceil(category.products.length / 2)
    : category.products.length;
  const firstHalf = category.products.slice(0, midpoint);
  const secondHalf = shouldSplitTable ? category.products.slice(midpoint) : [];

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

      {isTableMode && category.tableConfig ? (
        <div className="torte-panel">
          <div className="torte-panel-intro">
            <span className="torte-panel-badge">
              {category.tableConfig.badge}
            </span>
            <div className="torte-panel-intro-text">
              <h3 className="torte-panel-title">
                {category.tableConfig.title}
              </h3>
              <p className="torte-panel-subtitle">
                {category.tableConfig.subtitle}
              </p>
            </div>
          </div>

          <div
            className={
              showcaseCards.length > 0
                ? "torte-panel-grid"
                : "torte-panel-grid torte-panel-grid--single"
            }
          >
            <div
              className={
                secondHalf.length > 0
                  ? "torte-tables-group torte-tables-group--split"
                  : "torte-tables-group"
              }
            >
              <TorteTableChunk
                products={firstHalf}
                currency={currency}
                sizeColumnLabel={category.tableConfig.sizeColumnLabel}
                servesColumnLabel={category.tableConfig.servesColumnLabel}
                priceColumnLabel={category.tableConfig.priceColumnLabel}
                showServesCol={showServesCol}
              />
              {secondHalf.length > 0 ? (
                <TorteTableChunk
                  products={secondHalf}
                  currency={currency}
                  sizeColumnLabel={category.tableConfig.sizeColumnLabel}
                  servesColumnLabel={category.tableConfig.servesColumnLabel}
                  priceColumnLabel={category.tableConfig.priceColumnLabel}
                  showServesCol={showServesCol}
                  hideHeaderOnMobile
                />
              ) : null}
            </div>

            {showcaseCards.length > 0 ? (
              <div className="torte-showcase-grid">
                {showcaseCards.map((card) => (
                  <div key={card.id} className="torte-showcase-card">
                    <MenuImage
                      src={card.image}
                      fallbackSrc={fallbackImage}
                      alt={card.title}
                      className="torte-showcase-img"
                    />
                    <div className="torte-showcase-overlay">
                      <span className="torte-showcase-title">{card.title}</span>
                      <span
                        className={
                          card.isPriceSubtitle
                            ? "torte-showcase-price"
                            : "torte-showcase-subtitle"
                        }
                      >
                        {card.subtitle}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      ) : (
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
      )}
    </section>
  );
});
