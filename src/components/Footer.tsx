import { memo } from "react";
import type { BrandInfo, FooterInfo } from "../types/menu";
import { ContactLinks } from "./ContactLinks";
import { MenuImage } from "./MenuImage";

interface FooterProps {
  brand: BrandInfo;
  footer?: FooterInfo;
}

export const Footer = memo(function Footer({ brand, footer }: FooterProps) {
  const title = [brand.name, brand.nameEn].filter(Boolean).join(" | ");

  return (
    <footer className="site-footer">
      <div className="menu-container">
        <div className="footer-grid">
          <div className="footer-col-brand">
            <div className="footer-brand">
              <MenuImage
                src={brand.logo}
                fallbackSrc={brand.fallbackImage}
                alt={brand.name}
                className="footer-logo"
              />
              <p className="footer-title">{title}</p>
            </div>
            <p className="footer-tagline">
              {footer?.summary ?? brand.tagline}
            </p>
          </div>

          <div className="footer-col">
            {footer?.hoursTitle ? (
              <span className="footer-heading">{footer.hoursTitle}</span>
            ) : null}
            <p className="footer-note-text">
              {footer?.hoursDetail ?? brand.hours}
            </p>
            {footer?.serviceNote ? (
              <p className="footer-note-text">{footer.serviceNote}</p>
            ) : null}
          </div>

          <div className="footer-col">
            {footer?.contactTitle ? (
              <span className="footer-heading">{footer.contactTitle}</span>
            ) : null}
            {footer?.address ? (
              <p className="footer-note-text">{footer.address}</p>
            ) : null}
            <ContactLinks contact={brand.contact} variant="footer" />
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-bottom-copy">{footer?.copyright ?? title}</p>
          {footer?.credit ? (
            <p className="footer-bottom-credit">{footer.credit}</p>
          ) : (
            brand.taglineEn && (
              <p className="footer-bottom-credit">{brand.taglineEn}</p>
            )
          )}
        </div>
      </div>
    </footer>
  );
});
