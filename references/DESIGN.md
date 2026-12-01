---
name: Royal Pistachio Patisserie
colors:
  surface: '#fbfaef'
  surface-dim: '#dbdad0'
  surface-bright: '#fbfaef'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f4e9'
  surface-container: '#efeee3'
  surface-container-high: '#eae9de'
  surface-container-highest: '#e4e3d8'
  on-surface: '#1b1c16'
  on-surface-variant: '#424941'
  inverse-surface: '#30312a'
  inverse-on-surface: '#f2f1e6'
  outline: '#727970'
  outline-variant: '#c2c8be'
  surface-tint: '#426746'
  primary: '#02270c'
  on-primary: '#ffffff'
  primary-container: '#193d20'
  on-primary-container: '#81a883'
  inverse-primary: '#a8d1a9'
  secondary: '#715c18'
  on-secondary: '#ffffff'
  secondary-container: '#fee08e'
  on-secondary-container: '#78621d'
  tertiary: '#202300'
  on-tertiary: '#ffffff'
  tertiary-container: '#353901'
  on-tertiary-container: '#9fa460'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#c3edc3'
  primary-fixed-dim: '#a8d1a9'
  on-primary-fixed: '#002109'
  on-primary-fixed-variant: '#2a4f30'
  secondary-fixed: '#fee08e'
  secondary-fixed-dim: '#e1c475'
  on-secondary-fixed: '#241a00'
  on-secondary-fixed-variant: '#584400'
  tertiary-fixed: '#e3e89d'
  tertiary-fixed-dim: '#c6cc84'
  on-tertiary-fixed: '#1b1d00'
  on-tertiary-fixed-variant: '#464a10'
  background: '#fbfaef'
  on-background: '#1b1c16'
  surface-variant: '#e4e3d8'
typography:
  display-lg:
    fontFamily: IBM Plex Sans
    fontSize: 2.5rem
    fontWeight: '700'
    lineHeight: 3rem
  display-lg-mobile:
    fontFamily: IBM Plex Sans
    fontSize: 1.875rem
    fontWeight: '700'
    lineHeight: 2.375rem
  headline-lg:
    fontFamily: IBM Plex Sans
    fontSize: 1.75rem
    fontWeight: '600'
    lineHeight: 2.25rem
  headline-md:
    fontFamily: IBM Plex Sans
    fontSize: 1.375rem
    fontWeight: '600'
    lineHeight: 1.875rem
  headline-sm:
    fontFamily: IBM Plex Sans
    fontSize: 1.125rem
    fontWeight: '600'
    lineHeight: 1.625rem
  body-lg:
    fontFamily: IBM Plex Sans
    fontSize: 1rem
    fontWeight: '400'
    lineHeight: 1.625rem
  body-md:
    fontFamily: IBM Plex Sans
    fontSize: 0.875rem
    fontWeight: '400'
    lineHeight: 1.375rem
  label-lg:
    fontFamily: IBM Plex Sans
    fontSize: 0.875rem
    fontWeight: '600'
    lineHeight: 1.25rem
    letterSpacing: 0.02em
  label-md:
    fontFamily: IBM Plex Sans
    fontSize: 0.75rem
    fontWeight: '500'
    lineHeight: 1rem
    letterSpacing: 0.04em
  price-tag:
    fontFamily: IBM Plex Sans
    fontSize: 1.25rem
    fontWeight: '700'
    lineHeight: 1.25rem
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1rem
  gutter-desktop: 1.5rem
  margin: 1rem
  margin-desktop: 3rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

The brand identity represents an artisanal heritage patisserie specializing in gourmet Middle Eastern confectioneries and refined Western desserts. The experience targets discerning patrons, dining guests scanning in-store QR codes, and confectionery gift buyers looking for uncompromising craftsmanship and culinary indulgence.

The visual style blends **Modern Organic Luxury** with **Editorial Warmth**:
- Generous, airy layouts that honor the culinary artistry of handmade baklava, pistachio entremets, kunafa, and French-style gateaux.
- A natural, warm hospitality palette dominated by deep pistachio forest green, warm cream parchment, and muted gold accents.
- Focus strictly on browsing, sensory immersion, and fast in-venue discovery. The interface eliminates cart abandonment friction, aggressive upsell banners, and checkout modals in favor of large-format food editorial cards, crisp price hierarchy, and effortless bilingual/RTL scanning.

## Colors

The palette is rooted in natural pistachio botanical tones and warm luxury:

- **Primary (`#193D20` - Deep Forest Green)**: Used for primary navigation headers, active category indicators, major headline elements, and selected states. Conveys grounded heritage, richness, and botanical pistachio roots.
- **Secondary (`#B49A50` - Muted Gold)**: The artisanal accent. Applied to prices, signature badge highlights, hairline rules, rating stars, and subtle embellishments.
- **Tertiary (`#828747` - Olive Pistachio)**: Secondary accents, dietary icons (e.g., vegan/nut profiles), subtle botanical motifs, and filter chip borders.
- **Neutral Dark (`#292A23` - Warm Charcoal)**: Replaces harsh pure black for all primary body typography, product Arabic/English titles, and secondary descriptors to preserve warmth.
- **Surface Canvas (`#FAF8F1` - Warm Cream)**: The primary background tone evoking smooth pastry cream and ivory textured parchment.
- **Surface Container (`#FFFFFF` - Pure White)**: Crisp card surfaces that make high-resolution confectionery photography stand out cleanly without muddying hues.

## Typography

The type system prioritizes bilingual harmony with primary focus on Right-to-Left (RTL) Arabic typography accompanied by balanced Latin subtitles.

- **Typeface**: `IBM Plex Sans` (loaded with full Arabic and Latin weights) ensures geometric balance, open counters, and high legibility on mobile handheld displays in low restaurant ambient lighting.
- **RTL Fluidity**: All text blocks naturally align to the right in Arabic view, with prices, weights, and currency denominators clearly positioned alongside item titles.
- **Price Treatment**: Prices are treated as distinct typographic milestones (`price-tag` level) rendered in Muted Gold (`#B49A50`) or Deep Forest Green (`#193D20`) with numeric values set bold and currency suffixes (`ج.م` / `EGP`) set at `label-md`.
- **Editorial Sub-headers**: Dual Arabic and English category headers (e.g., `منيو الجاتوهات والتورت / Cakes & Gateaux`) maintain clear optical spacing with slightly increased line heights to accommodate Arabic diacritics and ascenders comfortably.

## Layout & Spacing

The layout is built for immediate handheld navigation via table QR codes, expanding elegantly to larger screens for catering inquiries or counter tablet menus:

- **Mobile Phone (Base)**: Single-column feed or compact 2-column dessert showcase grid. Gutter at 16px (`1rem`), side margin at 16px (`1rem`). Sticky category tab header with horizontal scrolling and RTL scroll snaps.
- **Tablet / Large Handheld (640px - 1024px)**: 2 to 3-column masonry/grid for dessert item cards. Gutter expands to 20px, margin to 32px.
- **Desktop / In-store Kiosk (1024px+)**: Max container width of 1200px centered on `#FAF8F1` canvas with 4-column item grids, generous 48px outer canvas margin.

Vertical rhythm enforces generous breathing space (`space-xl` / 40px) between menu sections to echo physical restaurant menu elegance.

## Elevation & Depth

Visual depth avoids artificial drop-shadows, prioritizing tactile paper layers and subtle gold/cream outlines:

- **Surface Layers**: The base page rests on Warm Cream (`#FAF8F1`). Cards use Pure White (`#FFFFFF`) to elevate dessert imagery.
- **Tactile Outlines**: Instead of harsh borders, cards feature a soft 1px border using `rgba(180, 154, 80, 0.22)` (Muted Gold) or `rgba(41, 42, 35, 0.06)` (Warm Charcoal).
- **Subtle Elevation**:
  - *Standard Card Rest*: `box-shadow: 0 4px 20px -2px rgba(41, 42, 35, 0.04);`
  - *Interactive Card Hover / Tap*: `box-shadow: 0 8px 24px -4px rgba(25, 61, 32, 0.08);`
  - *Sticky Navigation Bar*: Crisp frosted overlay using `background: rgba(250, 248, 241, 0.94); backdrop-filter: blur(10px);` bordered below by a 1px hairline in `rgba(180, 154, 80, 0.25)`.

## Shapes

The design system adopts a balanced **Rounded (`2`)** curvature language:
- **Product Cards & Imagery Containers**: 16px (`rounded-lg`) border radius, framing round pistachio sweets and square baklava cuts gently.
- **Category Chips & Badges**: 8px (`rounded`) for understated refinement, or fully pill-shaped for specialty tag markers (e.g., "Signature", "بالسمن البلدي").
- **Modal Sheets / Bottom Drawers**: 24px (`rounded-xl`) on top edges for mobile item ingredient/allergen breakdowns.
- **Image Aspect Ratios**: Strict 4:3 or 1:1 square ratios with `object-fit: cover` to maintain cohesive visual presentation across photography styles.

## Components

### 1. Header & Brand Bar
- Features the bilingual logotype centered with the pistachio crest.
- Sticky navigation bar housing category navigation pills (`الجاتوهات`, `الشرقي`, `التورت`, `المعلبات`).
- Active category is filled in Deep Forest Green (`#193D20`) with white text; inactive categories are Warm Cream with hairline Muted Gold borders and Warm Charcoal text.

### 2. Dessert Cards
- **Editorial Card (Large)**:
  - Top: High-resolution photography container (aspect ratio 4:3) with 16px corner radius.
  - Optional floating top-right badge: Olive Pistachio pill (`#828747`) with white text (e.g., "الأكثر طلباً" / "Best Seller").
  - Content block: Arabic title in `headline-sm` (`#292A23`), English translation in `label-md` (`#828747`).
  - Bottom row: Muted gold price tag in `price-tag` with unit indicator (e.g., `180 ج.م / كيلو` or `25 ج.م / قطعة`), and an allergen icon (nuts, dairy).
- **Compact List Item (Traditional Pastry Rows)**:
  - For items sold by weight or piece without individual photos (such as assorted baklava varieties and kunafa trays).
  - Clean dotted or hairline leader connecting item title (right) to price (left), echoing high-end printed pastry menus.

### 3. Category Filter Chips
- Horizontally scrollable bar with concealed scrollbars and soft fade edges.
- Text centered, padding `0.5rem 1rem`, radius `9999px` (pill) or `8px`.
- Smooth state transition with 0.15s ease.

### 4. Detail Modal Sheet (Allergens & Sizing)
- Bottom-sheet triggerable on card tap to inspect cake sizes (e.g., `مقاس 16`, `مقاس 20`, `قلب وسط`) or custom weight orders.
- Pure White background, gold hairline dividers (`rgba(180, 154, 80, 0.25)`), and simple size/price matrix tables.

### 5. Botanical Decorative Accents
- Subtle hairline flourish dividers centered between major sections featuring the signature twin pistachio leaf motif in Muted Gold (`#B49A50`).
- Strictly non-intrusive: decorative flourishes never compete with product descriptions or pricing readability.