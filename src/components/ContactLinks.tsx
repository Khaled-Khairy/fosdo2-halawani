import { memo } from "react";
import { buildWhatsAppUrl, resolveExternalUrl } from "../data/menu";
import type { BrandContact } from "../types/menu";

interface ContactLinksProps {
  contact?: BrandContact;
  variant?: "header" | "footer";
}

export const ContactLinks = memo(function ContactLinks({
  contact,
  variant = "header",
}: ContactLinksProps) {
  const facebookUrl = resolveExternalUrl(contact?.facebookUrl);
  const whatsappUrl = buildWhatsAppUrl(contact?.whatsappNumber);

  if (!facebookUrl && !whatsappUrl) {
    return null;
  }

  return (
    <div
      className={
        variant === "header"
          ? "contact-links contact-links--header"
          : "contact-links contact-links--footer"
      }
    >
      {whatsappUrl ? (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="contact-pill contact-pill--whatsapp"
          aria-label={contact?.whatsappLabel ?? "WhatsApp"}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
          </svg>
          {contact?.whatsappLabel ? <span>{contact.whatsappLabel}</span> : null}
        </a>
      ) : null}

      {facebookUrl ? (
        <a
          href={facebookUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="contact-pill contact-pill--facebook"
          aria-label={contact?.facebookLabel ?? "Facebook"}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V5c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2V11H7.5v3h2.7v8h3.3Z" />
          </svg>
          {contact?.facebookLabel ? (
            <span
              className={
                variant === "header" ? "contact-pill-label-desktop" : undefined
              }
            >
              {contact.facebookLabel}
            </span>
          ) : null}
        </a>
      ) : null}
    </div>
  );
});
