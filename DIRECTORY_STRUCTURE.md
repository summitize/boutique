# Vastrika Boutique - File Structure

## Complete Project Structure

```
boutique/
│
├── 📄 Configuration Files
├── package.json                    # Dependencies and scripts
├── package-lock.json              # Locked dependency versions
├── tailwind.config.js             # Tailwind CSS customization
├── postcss.config.js              # CSS processing configuration
├── next.config.js                 # Next.js configuration
├── jsconfig.json                  # JavaScript path aliases
├── .eslintrc.json                 # ESLint rules
├── .gitignore                     # Git ignore patterns
├── .env.example                   # Environment variables template
│
├── 📚 Documentation Files
├── README.md                      # Project overview and setup
├── GETTING_STARTED.md             # Quick start guide
├── FEATURES.md                    # Complete feature checklist
├── DIRECTORY_STRUCTURE.md         # This file
│
├── 📁 Source Code (src/)
│   │
│   ├── 📁 app/                    # Next.js App Router
│   │   │
│   │   ├── layout.jsx             # Root layout component
│   │   ├── page.jsx               # Homepage (/)
│   │   ├── globals.css            # Global styles and utilities
│   │   │
│   │   ├── 📁 products/
│   │   │   └── page.jsx           # Products listing page
│   │   │
│   │   ├── 📁 product/[id]/
│   │   │   └── page.jsx           # Product detail page (dynamic)
│   │   │
│   │   ├── 📁 cart/
│   │   │   └── page.jsx           # Shopping cart page
│   │   │
│   │   ├── 📁 checkout/
│   │   │   └── page.jsx           # Checkout/payment page
│   │   │
│   │   ├── 📁 about/
│   │   │   └── page.jsx           # About us page
│   │   │
│   │   └── 📁 contact/
│   │       └── page.jsx           # Contact/support page
│   │
│   ├── 📁 components/             # Reusable React components
│   │   ├── Header.jsx             # Navigation header component
│   │   ├── Footer.jsx             # Footer component
│   │   └── ProductCard.jsx        # Product card component
│   │
│   └── 📁 lib/                    # Utilities and libraries
│       ├── store.js               # Zustand cart state store
│       └── products.js            # Product data and constants
│
└── 📁 public/                     # Static assets (optional)
```

## File Descriptions

### Configuration Files

| File | Purpose |
|------|---------|
| `package.json` | Project dependencies, scripts, and metadata |
| `tailwind.config.js` | Tailwind CSS theme customization |
| `postcss.config.js` | PostCSS plugins for CSS processing |
| `next.config.js` | Next.js framework configuration |
| `jsconfig.json` | JavaScript path aliases and compiler options |
| `.eslintrc.json` | Code quality and linting rules |
| `.env.example` | Template for environment variables |

### Source Files Overview

#### Pages (src/app/)
- **page.jsx** (7 pages) - Main page templates
- **layout.jsx** - Root layout wrapping all pages
- **globals.css** - Global styles and Tailwind directives

#### Components (src/components/)
- **Header.jsx** - Navigation bar with mobile menu
- **Footer.jsx** - Footer with newsletter and social links
- **ProductCard.jsx** - Reusable product display card

#### Utilities (src/lib/)
- **store.js** - Zustand store for cart state management
- **products.js** - Product data, categories, and testimonials

## Page Routing

```
/                    → Homepage
/products            → Product listing page
/product/[id]        → Product detail page
/cart                → Shopping cart page
/checkout            → Checkout page
/about               → About us page
/contact             → Contact page
```

## Component Tree Structure

```
<RootLayout>
  ├── <Header />
  ├── <main>
  │   ├── <HomePage />
  │   ├── <ProductsPage />
  │   ├── <ProductDetailPage />
  │   ├── <CartPage />
  │   ├── <CheckoutPage />
  │   ├── <AboutPage />
  │   └── <ContactPage />
  │       └── <ProductCard /> (multiple instances)
  └── <Footer />
```

## Data Flow

```
User Interaction
       ↓
Component State (React)
       ↓
Zustand Store (Cart)
       ↓
LocalStorage (Persistence)
       ↓
Updated UI
```

## Import Paths

Using `@/` alias (defined in jsconfig.json):

```javascript
// Instead of:
import ProductCard from '../../../components/ProductCard';

// Use:
import ProductCard from '@/components/ProductCard';
```

## Environment Setup

### Required Dependencies
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "next": "^14.0.0",
  "zustand": "^4.4.1"
}
```

### DevDependencies
```json
{
  "tailwindcss": "^3.3.0",
  "postcss": "^8.4.31",
  "autoprefixer": "^10.4.16",
  "eslint": "^8.50.0",
  "eslint-config-next": "^14.0.0"
}
```

## Key Files Explanation

### store.js (State Management)
```javascript
// Manages:
// - addToCart(product, quantity)
// - removeFromCart(productId)
// - updateQuantity(productId, quantity)
// - getTotalPrice()
// - getTotalItems()
```

### products.js (Data)
```javascript
// Exports:
// - products: Array of 12 product objects
// - categories: Array of 5 category objects
// - testimonials: Array of 3 testimonial objects
```

### globals.css (Styling)
```css
// Includes:
// - Tailwind directives (@tailwind)
// - Custom utilities
// - Custom scrollbar styling
// - Animation definitions
```

## Build Output

After running `npm run build`:
```
.next/
├── static/
│   ├── chunks/
│   │   └── [JavaScript bundles]
│   └── css/
│       └── [CSS files]
├── server/
│   └── [Server-side files]
└── public/
    └── [Static assets]
```

## Development vs Production

### Development
```bash
npm run dev
# Runs on localhost:3000
# Hot reload enabled
# Dev tools available
```

### Production
```bash
npm run build
npm start
# Optimized bundle
# Minimal file size
# Maximum performance
```

## Asset Paths

### Images
- External: Unsplash URLs used for all product images
- Public: Place static assets in `public/` folder

### Fonts
- Google Fonts: Playfair Display, Poppins
- Loaded in `layout.jsx`

## Error Boundaries

```
src/app/
├── page.jsx       # Home (shows empty cart error gracefully)
├── product/[id]/  # Detail (shows "Product not found" if invalid ID)
├── cart/          # Cart (shows "Empty cart" message)
```

## Performance Optimizations

- ✅ Image optimization with Next.js Image component
- ✅ Code splitting for each page
- ✅ Lazy loading for components
- ✅ CSS minification with Tailwind
- ✅ JavaScript bundling and minification

## Accessibility Features

- ✅ Semantic HTML
- ✅ ARIA labels on interactive elements
- ✅ Keyboard navigation support
- ✅ Color contrast compliance
- ✅ Form labels and validation

---

**Total Lines of Code**: ~2000+
**Total Components**: 3 major + 7 pages
**Total Data**: 12 products + 5 categories + 3 testimonials
