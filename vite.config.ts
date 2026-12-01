import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

function resolveSiteUrl(): string | null {
  const vercelUrl =
    process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  const raw =
    process.env.VITE_SITE_URL ||
    process.env.URL ||
    process.env.DEPLOY_PRIME_URL ||
    process.env.CF_PAGES_URL ||
    (vercelUrl ? `https://${vercelUrl}` : "");

  const trimmed = raw.trim().replace(/\/+$/, "");
  return trimmed && /^https?:\/\//i.test(trimmed) ? trimmed : null;
}

function absoluteSocialMetaPlugin(): Plugin {
  return {
    name: "absolute-social-meta",
    transformIndexHtml(html) {
      const siteUrl = resolveSiteUrl();
      if (!siteUrl) {
        return html;
      }

      const rewritten = html.replaceAll(
        'content="/images/hero.jpg"',
        `content="${siteUrl}/images/hero.jpg"`,
      );

      return {
        html: rewritten,
        tags: [
          {
            tag: "meta",
            attrs: { property: "og:url", content: `${siteUrl}/` },
            injectTo: "head",
          },
          {
            tag: "link",
            attrs: { rel: "canonical", href: `${siteUrl}/` },
            injectTo: "head",
          },
        ],
      };
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), absoluteSocialMetaPlugin()],
});
