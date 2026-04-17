# THIRD LAYER CO. — Website Build Plan

**Project:** Premium STL marketplace for 3D print files  
**Tech Stack:** Next.js 14 + React + TailwindCSS + TypeScript  
**Hosting:** Vercel  
**Launch Target:** MVP with Home, Shop, Product Detail pages  

---

## Overview

Build a **dark, minimal, premium-feeling website** for selling STL files. Key differentiators:
- **Glassmorphism:** Strategic use on navbar, sidebar, product cards, modals (4 locations only)
- **Mouse-reactive lighting:** Subtle radial gradient effect following cursor on glass surfaces
- **Brand-first design:** PIRULEN typography, dark green (#132A13) primary, minimal UI clutter
- **Performance-optimized:** requestAnimationFrame throttling, mobile effect disabling

**Scope:** MVP with Home + Shop + Product Detail pages, mock product data (no real payments initially)

---

## Phase 1: Project Setup & Infrastructure

### 1.1 Initialize Next.js Project
```bash
npx create-next-app@latest third-layer --typescript --tailwind --no-eslint
cd third-layer
```

**Dependencies to install:**
- None additional initially (Next.js 14 bundles React, TypeScript, TailwindCSS)

### 1.2 Configure TailwindCSS with Brand Colors

Edit `tailwind.config.ts`:
- Define CSS variables for brand colors: `--color-primary: #132A13`, `--color-secondary: #495057`, `--color-light: #ADB5BD`
- Set spacing scale to 8px system (already default in Tailwind)
- Configure custom max-width: 1200px
- Extend theme with custom colors object

### 1.3 Set Up PIRULEN Font Loading

Create `@font-face` in `styles/globals.css`:
```css
@font-face {
  font-family: 'Pirulen';
  src: url('/fonts/Pirulen.otf') format('opentype');
  font-weight: 400;
  font-display: swap;
}
```

Copy font file to `/public/fonts/Pirulen.otf` (preload for performance).

### 1.4 Create Global Styles

`styles/globals.css`:
- CSS variable definitions (colors, spacing)
- Typography base styles (headings use PIRULEN + 0.08em letter-spacing + uppercase, body uses Inter/system sans)
- Reusable glass classes (`.glass`, `.glass-strong`)
- Base reset + dark theme defaults

### 1.5 Folder Structure

```
/public
  /fonts
    Pirulen.otf
  /products
    [product images here]
  /assets
    logo.png
    logo-with-name.png

/src
  /components
    MousePositionProvider.tsx
    GlassOverlay.tsx
    Navbar.tsx
    ProductCard.tsx
    FilterSidebar.tsx
    Button.tsx
    Hero.tsx
    FeaturedProducts.tsx
    Footer.tsx
  /pages
    _app.tsx
    index.tsx (Home)
    shop.tsx
    products
      [id].tsx (Product Detail)
  /lib
    mockProducts.ts
  /styles
    globals.css

tailwind.config.ts
```

---

## Phase 2: Core Components (Foundational)

### 2.1 MousePositionProvider Context

File: `/src/components/MousePositionProvider.tsx`

**Responsibility:**
- Track global mouse position via `useState`
- Use `useEffect` + `requestAnimationFrame` to throttle updates (avoid jank)
- Provide position via React Context (x, y coordinates in pixels)
- Disable tracking on mobile (detect touch capability)

**Key features:**
- `useMousePosition()` hook to consume context
- Throttle listener updates (calculate delta, only update if movement > threshold)
- Memory efficient: single listener on `document`, not per-component

### 2.2 GlassOverlay Component

File: `/src/components/GlassOverlay.tsx`

**Responsibility:**
- Accept mouse position (x, y) from context
- Render radial gradient background that follows cursor
- Support intensity prop (0–1 scale) for hover states
- Smooth transitions (0.2s–0.3s CSS)

**Implementation:**
```css
background: radial-gradient(
  circle at var(--x) var(--y),
  rgba(255,255,255,var(--intensity)),
  transparent 40%
);
```

**Props:** `mouseX`, `mouseY`, `intensity` (default 0.06, hover 0.08–0.1)

### 2.3 Button Component

File: `/src/components/Button.tsx`

**Responsibility:**
- Solid button style (NO glass)
- Background: #495057, text: #ADB5BD
- Hover state: slightly lighter gray
- Smooth transitions (0.2s)

**Props:** `children`, `onClick`, `className` (for extension)

### 2.4 Navbar Component

File: `/src/components/Navbar.tsx`

**Responsibility:**
- Sticky header with logo (left) + nav links (right)
- Glass background (primary glass usage point)
- Integrate GlassOverlay for mouse-reactive lighting
- Links: Home, Shop, About (placeholder)
- Fully responsive (hamburger menu on mobile)

**Key features:**
- Use MousePositionProvider context for lighting
- Base intensity 0.04 (very subtle)
- On hover: intensity 0.06–0.08
- Mobile: glass effect disabled (media query)

### 2.5 ProductCard Component

File: `/src/components/ProductCard.tsx`

**Responsibility:**
- Display single product with image, name, category, difficulty badge
- Subtle glass background
- Mouse-reactive lighting effect
- Hover: scale 1.02 + lighting intensifies
- Click: navigate to product detail page

**Props:** `product` (id, name, category, difficulty, image, price)

### 2.6 FilterSidebar Component

File: `/src/components/FilterSidebar.tsx`

**Responsibility:**
- Glass panel (secondary glass usage point)
- Filter options:
  - **Category:** Mechanical, Functional, Decorative, Utility, Other
  - **Difficulty:** Beginner, Intermediate, Advanced
- Checkboxes for multi-select
- Pass selected filters up to parent Shop page for filtering logic

**Props:** `onFilterChange` (callback), `initialFilters` (optional)

### 2.7 Hero Component

File: `/src/components/Hero.tsx`

**Responsibility:**
- Full-width hero section (NO glass background)
- Headline: "ENGINEERED FOR CLEAN PRINTS" (PIRULEN, uppercase, large)
- Subtext: "Precision-built STL files for reliable results." (Inter, light gray)
- CTA Button: "BROWSE COLLECTION" or similar

**Layout:** Centered, max-width 1200px, generous padding

### 2.8 FeaturedProducts Component

File: `/src/components/FeaturedProducts.tsx`

**Responsibility:**
- Display 4–6 featured products in grid
- Uses ProductCard component
- Responsive: 4 cols (desktop) → 2 cols (tablet) → 1 col (mobile)

---

## Phase 3: Pages & Layouts

### 3.1 Home Page (`/src/pages/index.tsx`)

**Sections:**
1. Hero (headline, subtext, CTA button)
2. FeaturedProducts section (4–6 products from mock data)
3. Brief value prop text
4. Footer

**Layout:** Full-width, dark background #132A13

### 3.2 Shop Page (`/src/pages/shop.tsx`)

**Layout:** Two-column
- **Left column:** FilterSidebar (glass panel) — sticky on desktop, collapsible on mobile
- **Right column:** Product grid with filtered results

**State management:**
- `useState` for selected filters (category, difficulty)
- Filter mock products array based on selections
- Display count of results

**Responsive:** On mobile, stack sidebar above grid or use modal toggle

### 3.3 Product Detail Page (`/src/pages/products/[id].tsx`)

**Dynamic routing:** `/products/[id]` (e.g., `/products/gear-connector-v1`)

**Sections:**
1. Breadcrumb navigation (Home > Shop > Product Name)
2. Product image (large, left) + info (right)
3. Description text
4. Print specs section:
   - Difficulty badge
   - Recommended materials
   - Print settings (temperature, infill, speed — mock data)
5. Price display
6. Download CTA button (triggers download or mock checkout flow)
7. Related products (2–3 similar items)

**Layout:** Max-width 1200px, 2 columns on desktop → 1 column on mobile

### 3.4 Layout Wrapper

File: `/src/components/Layout.tsx` (optional, for reusable layout)

- Wraps all pages
- Navbar at top
- Footer at bottom
- Main content area with max-width 1200px
- Consistent padding/spacing

### 3.5 Footer Component

File: `/src/components/Footer.tsx`

**Content (minimal):**
- Company name + copyright
- Quick links (Home, Shop, About)
- Social links (optional)
- Background: slightly lighter than primary (#1a3a1a or similar)

---

## Phase 4: Mouse-Reactive Lighting Implementation

### 4.1 Integrate MousePositionProvider at App Root

Edit `/src/pages/_app.tsx`:
```tsx
import MousePositionProvider from '@/components/MousePositionProvider';

export default function App({ Component, pageProps }) {
  return (
    <MousePositionProvider>
      <Component {...pageProps} />
    </MousePositionProvider>
  );
}
```

### 4.2 Connect Navbar to Lighting

- Navbar receives mouse position from `useMousePosition()` hook
- Pass to GlassOverlay component
- Base intensity: 0.04
- Hover state (on Navbar element): intensity 0.08

### 4.3 Connect ProductCard to Lighting

- ProductCard receives mouse position
- Pass to GlassOverlay
- Base intensity: 0.04–0.06
- On card hover: intensity 0.08–0.1
- Scale transform on hover: 1.02

### 4.4 Connect FilterSidebar to Lighting

- Sidebar receives mouse position
- Pass to GlassOverlay
- Base intensity: 0.05
- Smooth transition: 0.3s

### 4.5 Mobile Optimization

Add CSS media query to disable effects on touch devices:
```css
@media (hover: none) and (pointer: coarse) {
  .glass-overlay {
    display: none; /* or reduce intensity to 0 */
  }
}
```

---

## Phase 5: Mock Data & Styling

### 5.1 Create Mock Products

File: `/src/lib/mockProducts.ts`

**Product structure:**
```typescript
interface Product {
  id: string;
  name: string;
  category: 'Mechanical' | 'Functional' | 'Decorative' | 'Utility' | 'Other';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  image: string; // path to /public/products/
  price: number;
  description: string;
  printSpecs: {
    material: string;
    difficulty: string;
    settings: string;
  };
}
```

**Sample data:** 12–15 products across all categories/difficulties (for shop grid)

### 5.2 Brand Colors & Typography

Apply in components:
- **Backgrounds:** #132A13 (primary), #1a3a1a (slightly lighter for cards)
- **Text:** #ADB5BD (light gray)
- **Secondary UI:** #495057 (buttons, secondary elements)
- **Headings:** PIRULEN, uppercase, 0.08em letter-spacing
- **Body:** Inter or system sans-serif
- **Spacing:** 8px base unit (8, 16, 24, 32, etc.)

### 5.3 Responsive Grid Styling

ProductCard grid:
- Desktop (1200px+): 4 columns
- Tablet (768px–1199px): 2 columns
- Mobile (<768px): 1 column
- Gap: 24px (3 × 8px)

---

## Phase 6: Quality Assurance & Optimization

### 6.1 Responsiveness Testing

- Mobile (360px): all components stack, sidebar toggles
- Tablet (768px): 2-column layout, sidebar sticky on left
- Desktop (1200px+): full layout, 4-column grid

### 6.2 Performance Testing

- Run Lighthouse audit (target >90 on Performance)
- Monitor mouse tracking performance (no jank/lag)
- Check for CLS (Cumulative Layout Shift) — ensure font loading doesn't shift layout
- Image optimization: use `next/image` component with proper sizing

### 6.3 Browser Compatibility

- Test backdrop-filter support (may not work on older Safari)
- Add `-webkit-` prefixes for backdrop-filter
- Test on Chrome, Firefox, Safari, Edge

### 6.4 Accessibility

- Semantic HTML (nav, main, article tags)
- ARIA labels for interactive elements
- Sufficient color contrast (#ADB5BD on #132A13 meets WCAG AA)
- Keyboard navigation support (Tab through filters, buttons)

### 6.5 Brand Consistency Check

- ✓ Colors match specs (#132A13, #495057, #ADB5BD)
- ✓ PIRULEN used for all headings
- ✓ No playful or bright UI elements
- ✓ Glassmorphism used ONLY on navbar, sidebar, cards, modals (4 locations)
- ✓ Mouse lighting subtle and functional (not distracting)

---

## Phase 7: Deployment

### 7.1 GitHub Setup

```bash
git init
git add .
git commit -m "Initial commit: Third Layer Co website"
git branch -M main
git remote add origin https://github.com/<username>/third-layer.git
git push -u origin main
```

### 7.2 Deploy to Vercel

1. Sign up/login at vercel.com
2. Import project from GitHub
3. Configure environment variables (if any — none needed for MVP)
4. Deploy

**Live URL:** `https://third-layer.vercel.app` (or custom domain)

### 7.3 Post-Launch Checklist

- [ ] All pages load without errors
- [ ] Images load from `/public/products/`
- [ ] Mouse tracking works on desktop (no lag)
- [ ] Mobile: effects disabled, layout responsive
- [ ] Shop filters work (category + difficulty)
- [ ] Product detail page displays specs correctly
- [ ] Lighthouse score >90
- [ ] Brand colors + fonts applied consistently
- [ ] Links navigate correctly (Home → Shop → Product Detail)

---

## File Checklist

### Essential Files (MVP)

```
✓ /public/fonts/Pirulen.otf
✓ /public/assets/logo.png
✓ /public/assets/logo-with-name.png
✓ /public/products/*.png (product images)

✓ src/components/MousePositionProvider.tsx
✓ src/components/GlassOverlay.tsx
✓ src/components/Navbar.tsx
✓ src/components/ProductCard.tsx
✓ src/components/FilterSidebar.tsx
✓ src/components/Button.tsx
✓ src/components/Hero.tsx
✓ src/components/FeaturedProducts.tsx
✓ src/components/Footer.tsx
✓ src/components/Layout.tsx (optional)

✓ src/pages/_app.tsx
✓ src/pages/index.tsx (Home)
✓ src/pages/shop.tsx
✓ src/pages/products/[id].tsx

✓ src/lib/mockProducts.ts

✓ styles/globals.css

✓ tailwind.config.ts
✓ tsconfig.json
✓ next.config.js
✓ package.json
```

---

## Key Decisions (Locked In)

| Decision | Choice | Rationale |
|----------|--------|-----------|
| **Framework** | Next.js 14 | Built-in SSR, optimization, Vercel deployment |
| **Styling** | TailwindCSS + CSS variables | Fast development, brand color consistency |
| **Component Library** | None (custom) | Aligns with "intentional design" brand brief |
| **Product Images** | `/public/products/` | Local assets, fast loading, no external dependencies |
| **Shop Filtering** | Category + Difficulty only | Simpler MVP, can expand later |
| **Mouse Tracking** | Context + RAF throttling | Clean architecture, prevents jank |
| **Glass Usage** | 4 locations only (navbar, sidebar, cards, modals) | Prevents overuse, maintains premium feel |
| **Mobile Effects** | Disabled on touch devices | Improves performance, better UX |
| **Hosting** | Vercel | Seamless Next.js deployment, free tier available |

---

## Notes for Future Phases

1. **Ecommerce Integration:** Mock data structure is extensible for real cart/checkout (add `cartItem`, `quantity` fields)
2. **Backend API:** Can add Node.js/Express backend later to replace mock data
3. **Search:** Consider adding product search (fuzzy matching) in future
4. **Categories:** Expand filtering options (material, print time, file size) based on user feedback
5. **Analytics:** Integrate Vercel Analytics or Plausible for traffic tracking
6. **SEO:** Add meta tags, open graph, structured data for search visibility

---

**Status:** ✓ Plan complete. Ready to begin Phase 1 (Project Setup).
