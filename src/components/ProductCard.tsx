import { memo } from "react";
import { formatPrice } from "../data/menu";
import type { CurrencyConfig, Product, ProductDetails } from "../types/menu";
import { MenuImage } from "./MenuImage";

interface ProductCardProps {
  product: Product;
  currency: CurrencyConfig;
  defaultUnit?: string;
  fallbackImage: string;
}

function DetailIcon({ icon }: { icon?: ProductDetails["icon"] }) {
  if (icon === "sparkles") {
    return (
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="product-detail-icon"
        aria-hidden="true"
      >
        <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
      </svg>
    );
  }

  if (icon === "layers") {
    return (
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="product-detail-icon"
        aria-hidden="true"
      >
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    );
  }

  if (icon === "gift") {
    return (
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="product-detail-icon"
        aria-hidden="true"
      >
        <rect x="3" y="8" width="18" height="4" rx="1" />
        <path d="M12 8v13" />
        <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
        <path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5" />
      </svg>
    );
  }

  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="product-detail-icon"
      aria-hidden="true"
    >
      <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
      <path d="M7 2v20" />
      <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
    </svg>
  );
}

export const ProductCard = memo(function ProductCard({
  product,
  currency,
  defaultUnit,
  fallbackImage,
}: ProductCardProps) {
  const unit = product.unit ?? defaultUnit;

  return (
    <article className="product-card">
      <div className="product-media">
        <MenuImage
          src={product.image}
          fallbackSrc={fallbackImage}
          alt={product.name}
          className="product-img"
        />
        {product.badge ? (
          <span className="product-badge">{product.badge}</span>
        ) : null}
      </div>

      <div className="product-body">
        <div className="product-copy">
          <div className="product-header-row">
            <h3 className="product-name">{product.name}</h3>
            <span className="product-price-tag">
              <span className="product-price">
                {formatPrice(product.price, currency)}
              </span>
              {unit ? <span className="product-unit">/{unit}</span> : null}
            </span>
          </div>

          {product.nameEn ? (
            <p className="product-name-en">{product.nameEn}</p>
          ) : null}

          {product.description ? (
            <p className="product-description">{product.description}</p>
          ) : null}
        </div>

        {(product.dozenPrice !== undefined || product.details) ? (
          <div className="product-footer-stack">
            {product.dozenPrice !== undefined ? (
              <div className="product-tier-row">
                <span>{product.dozenUnit ?? ""}</span>
                <span className="product-secondary-amount">
                  {formatPrice(product.dozenPrice, currency)}
                </span>
              </div>
            ) : null}

            {product.details ? (
              <div className="product-details-bar">
                <span className="product-detail-primary">
                  <DetailIcon icon={product.details.icon} />
                  <span>{product.details.primary}</span>
                </span>
                <span className="product-detail-secondary">
                  {product.details.secondary}
                </span>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
});
