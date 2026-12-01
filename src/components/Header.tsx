import { memo } from "react";
import type { BrandInfo, HeroHighlight } from "../types/menu";
import { ContactLinks } from "./ContactLinks";
import { MenuImage } from "./MenuImage";

interface HeaderProps {
  brand: BrandInfo;
}

function HighlightIcon({ icon }: { icon: HeroHighlight["icon"] }) {
  if (icon === "star") {
    return (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="hero-highlight-icon hero-highlight-icon--gold"
        aria-hidden="true"
      >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    );
  }

  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="hero-highlight-icon hero-highlight-icon--forest"
      aria-hidden="true"
    >
      <circle cx="12" cy="8" r="6" />
      <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
    </svg>
  );
}

export const Header = memo(function Header({ brand }: HeaderProps) {
  const subtitle = [brand.nameEn, brand.taglineEn].filter(Boolean).join(" — ");
  const hero = brand.hero;

  return (
    <header className="site-header">
      <div className="header-bar-band">
        <div className="menu-container">
          <div className="header-bar">
            <div className="brand-identity">
              <div className="brand-logo-ring">
                <MenuImage
                  src={brand.logo}
                  fallbackSrc={brand.fallbackImage}
                  alt={brand.name}
                  loading="eager"
                  className="brand-logo-img"
                />
              </div>
              <div className="brand-titles">
                <h1 className="brand-name">{brand.name}</h1>
                {subtitle ? <p className="brand-subtitle">{subtitle}</p> : null}
              </div>
            </div>

            {(brand.hours || brand.contact) ? (
              <div className="header-meta">
                {brand.hours ? (
                  <div className="hours-pill">
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="9" />
                      <polyline points="12 7 12 12 15 14" />
                    </svg>
                    <span>{brand.hours}</span>
                  </div>
                ) : null}
                <ContactLinks contact={brand.contact} variant="header" />
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {hero ? (
        <section className="hero-showcase" aria-label={hero.title}>
          <div className="menu-container">
            <div className="hero-layout">
              <div className="hero-copy">
                <span className="hero-badge">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8Z" />
                  </svg>
                  <span>{hero.badge}</span>
                </span>

                <h2 className="hero-heading">{hero.title}</h2>
                <p className="hero-subtitle">{hero.subtitle}</p>
                <p className="hero-body">{hero.body}</p>

                {hero.highlights.length > 0 ? (
                  <div className="hero-highlights">
                    {hero.highlights.map((item) => (
                      <div key={item.title} className="hero-highlight-card">
                        <HighlightIcon icon={item.icon} />
                        <div className="hero-highlight-text">
                          <span className="hero-highlight-title">{item.title}</span>
                          <span className="hero-highlight-subtitle">{item.subtitle}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>

              <div className="hero-media-frame">
                <div className="hero-media">
                  <MenuImage
                    src={hero.image}
                    fallbackSrc={brand.fallbackImage}
                    alt={hero.captionTitle}
                    loading="eager"
                    fetchPriority="high"
                    className="hero-media-img"
                  />
                  <div className="hero-media-overlay">
                    <div className="hero-overlay-caption">
                      <span className="hero-overlay-title">{hero.captionTitle}</span>
                      <span className="hero-overlay-subtitle">{hero.captionSubtitle}</span>
                    </div>
                    <div className="hero-overlay-chip">
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
                        <path d="M7 2v20" />
                        <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
                      </svg>
                      <span>{hero.captionChip}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : null}
    </header>
  );
});
