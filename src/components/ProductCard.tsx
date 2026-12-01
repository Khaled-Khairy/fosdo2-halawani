import { memo } from "react";
import { formatPrice } from "../data/menu";
import type { CurrencyConfig, Product } from "../types/menu";
import { MenuImage } from "./MenuImage";

interface ProductCardProps {
  product: Product;
  currency: CurrencyConfig;
  defaultUnit?: string;
  fallbackImage: string;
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
      </div>

      <div className="product-body">
        <div>
          <h3 className="product-name">{product.name}</h3>
          {product.description ? (
            <p className="product-description">{product.description}</p>
          ) : null}
        </div>

        <div className="product-pricing">
          <div className="product-price-row">
            <span className="product-price">
              {formatPrice(product.price, currency)}
            </span>
            {unit ? <span className="product-unit">/ {unit}</span> : null}
          </div>

          {product.dozenPrice !== undefined ? (
            <div className="product-tier-row">
              <span>{product.dozenUnit ?? ""}</span>
              <span className="product-secondary-amount">
                {formatPrice(product.dozenPrice, currency)}
              </span>
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
});
