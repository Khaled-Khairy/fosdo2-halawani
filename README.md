<p align="center">
  <img src="public/images/logo.jpeg" alt="حلواني فسدق | FOSDO2 Logo" width="180" />
</p>

# حلواني فسدق | FOSDO2 Digital Menu

A mobile-first, RTL Arabic digital menu for **حلواني فسدق (FOSDO2)** built with **React**, **TypeScript**, and **Vite**, designed for in-store QR code browsing with all menu content managed from a single JSON file.

![FOSDO2 Display Counter Banner](public/images/hero.jpg)

## Visuals & Design Reference

| Brand Logo | Site Hero Banner | Stitch UI Design Reference |
| :---: | :---: | :---: |
| <img src="public/images/logo.jpeg" alt="FOSDO2 Brand Logo" width="220" /> | <img src="public/images/hero.jpg" alt="FOSDO2 Hero Showcase" width="320" /> | <img src="references/screen.png" alt="Stitch UI Layout Reference" width="220" /> |

## Features

- **Single Source of Truth (`src/data/menu.json`)**: Brand details, currency formatting, categories, products, prices, and availability are driven entirely by JSON and validated at startup.
- **RTL Arabic Typography & Layout**: Built with `IBM Plex Sans Arabic` and logical RTL CSS properties for mobile, tablet, and desktop screens.
- **Sticky Category Navigation**: Horizontally scrollable category pills on mobile with smooth section scrolling and `IntersectionObserver` active-section tracking.
- **Flexible Section Layouts**:
  - Bilingual editorial product cards (1 column on mobile, 2 on small tablets, 3–4 on desktop) with Arabic & English names, descriptions, detail chips, and single-unit / dozen pricing.
  - Compact split size & price matrix table view (`displayMode: "table"`) for **التورت** (`tortes`).
- **Availability Filtering**: Products with `"available": false` (and categories with no available items) are automatically hidden from the customer-facing menu.
- **Graceful Image Fallback**: Empty or missing product image paths automatically fall back to `brand.fallbackImage` (`/images/logo.jpeg`) without broken image icons or 404 console errors.
- **Brand Social & Order Links**: Displays the official [Facebook page](https://www.facebook.com/share/1PNDPyxZ3Q/) and automatically reveals a WhatsApp order link (`https://wa.me/<digits>`) once a WhatsApp number is configured.

## Tech Stack

- **React 19** & **TypeScript**
- **Vite 8**
- **Oxlint** for linting
- **CSS Custom Properties** (`src/styles/tokens.css` & `src/styles/global.css`) with zero external UI or CSS runtime dependencies

## Project Structure

```text
├── index.html
├── public/
│   ├── favicon.svg
│   └── images/
│       ├── hero.jpg
│       └── logo.jpeg
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── components/
    │   ├── CategoryNavigation.tsx
    │   ├── CategorySection.tsx
    │   ├── ContactLinks.tsx
    │   ├── Footer.tsx
    │   ├── Header.tsx
    │   ├── MenuImage.tsx
    │   └── ProductCard.tsx
    ├── data/
    │   ├── menu.json
    │   └── menu.ts
    ├── styles/
    │   ├── global.css
    │   └── tokens.css
    └── types/
        └── menu.ts
```

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm

### Installation & Commands

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Run linter
npm run lint

# Type-check and build for production
npm run build

# Preview the production build locally
npm run preview
```

## Managing Menu Content

All menu data lives in `src/data/menu.json` and conforms to the interfaces in `src/types/menu.ts`:

- **Products**: Update `name`, `nameEn`, `description`, `details`, `price` (numeric), `image` (local path under `public/images/`, or `""` to use the brand fallback), and `available` (`true` / `false`). Every `id` across categories and products must be unique.
- **Product Images**: Place product photos inside `public/images/products/` and set each product's `image` field to `"/images/products/<filename>.jpg"`.
- **WhatsApp Ordering Link**: Set `brand.contact.whatsappNumber` in international digits format (for example `"2010xxxxxxxx"`) to display the `"اطلب عبر واتساب"` button in the header and footer.
