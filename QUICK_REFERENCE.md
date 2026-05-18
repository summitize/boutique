# Quick Reference Guide - Vastrika Boutique

## 🎯 Common Customizations

### 1. Change Brand Name & Logo

**File**: `src/components/Header.jsx`
```jsx
// Find this section (around line 25):
<div className="text-3xl font-display text-maroon hover:text-gold transition-colors">
  Vastrika  {/* Change this */}
</div>
<div className="text-xs text-gold font-semibold tracking-widest">
  BOUTIQUE  {/* Change this */}
</div>
```

### 2. Change Color Palette

**File**: `tailwind.config.js`
```javascript
colors: {
  maroon: '#8B2E3E',    // Primary - Change to your color
  peach: '#F5E6D3',     // Light accent
  cream: '#FFFEF9',     // Background
  gold: '#D4AF37',      // Accent
  beige: '#F0EDE5',     // Neutral
}
```

### 3. Update Product Data

**File**: `src/lib/products.js`
```javascript
export const products = [
  {
    id: 1,
    name: 'Your Product Name',
    category: 'Category',
    price: 2499,
    originalPrice: 3499,
    discount: 28,
    image: 'https://your-image-url.com',
    // ... more fields
  },
  // Add more products
];
```

### 4. Add New Product Category

**File**: `src/lib/products.js`
```javascript
export const categories = [
  // ... existing categories
  { id: 6, name: 'Your New Category', count: 2 },
];
```

### 5. Update Contact Information

**File**: `src/components/Footer.jsx`
```jsx
// Update phone, email, address, social links
<a href="tel:+919876543210">+91 98765 43210</a>
<a href="mailto:hello@vastrika.com">hello@vastrika.com</a>
```

**Also in**: `src/app/contact/page.jsx`

### 6. Change Homepage Hero Banner

**File**: `src/app/page.jsx`
```jsx
// Around line 20 - Update banner image and text
<h1 className="font-display text-5xl md:text-6xl text-white mb-6">
  Your New Heading  {/* Change this */}
</h1>
<p className="text-peach/90 text-lg mb-8">
  Your new subheading  {/* Change this */}
</p>
```

### 7. Add New Page

1. Create new folder: `src/app/your-page/`
2. Create `page.jsx` inside it
3. Use existing pages as template

```jsx
export default function YourPageName() {
  return (
    <div>
      {/* Your content */}
    </div>
  );
}
```

4. Add link in Header: `src/components/Header.jsx`

### 8. Modify Product Card Display

**File**: `src/components/ProductCard.jsx`
```jsx
// Change card styling, buttons, layout
// All classes use Tailwind CSS
```

### 9. Update Promo Codes

**File**: `src/app/cart/page.jsx`
```javascript
// Find the handleApplyPromo function:
if (promoCode === 'VASTRIKA10') {
  setDiscount(10);  // Change discount %
}
```

### 10. Change Shipping Rates

**File**: `src/app/cart/page.jsx` and `src/app/checkout/page.jsx`
```javascript
const shippingCost = finalPrice > 499 ? 0 : 99;
// Change 499 (min for free shipping) and 99 (shipping cost)
```

## 📱 Responsive Design Tips

### Test Responsive Design
```bash
# Chrome DevTools: F12 → Ctrl+Shift+M (or Cmd+Shift+M on Mac)
# Or resize browser window
```

### Common Breakpoints
```javascript
// Mobile: < 640px
// Tablet: 640px - 1024px
// Desktop: > 1024px
```

## 🎨 Styling Guide

### Tailwind Classes Used
- `text-maroon` - Use primary color
- `bg-gold` - Use accent background
- `shadow-soft` - Use soft shadow
- `card-premium` - Use premium card style
- `hover:scale-105` - Scale on hover

### Custom Utilities Available
```css
.card-premium         /* Premium card with shadow */
.text-shadow-sm       /* Small text shadow */
.text-shadow          /* Regular text shadow */
```

## 🔧 Component Props Reference

### ProductCard Component
```jsx
<ProductCard product={product} />
// product object structure:
{
  id: number,
  name: string,
  price: number,
  image: string,
  discount: number,
  rating: number,
  // ... more fields
}
```

### No Props Components
- `Header` - Uses cart store internally
- `Footer` - Standalone component

## 📊 Data Structure Reference

### Product Object
```javascript
{
  id: 1,
  name: 'Product Name',
  category: 'Category Name',
  price: 2499,
  originalPrice: 3499,
  discount: 28,
  image: 'url',
  rating: 4.8,
  reviews: 124,
  description: 'Description',
  sizes: ['S', 'M', 'L'],
  colors: ['Red', 'Blue'],
  inStock: true,
  deliveryDays: 3,
}
```

### Cart Item (in store)
```javascript
{
  ...product,
  quantity: 2,
  selectedColor: 'Red',
  selectedSize: 'M',
}
```

## 🛠️ API Routes (for future integration)

Ready to add API routes at `src/app/api/`:
```
src/app/api/
├── products/
│   ├── route.js        # GET products
│   └── [id]/route.js   # GET single product
├── cart/
│   └── route.js        # POST cart items
└── checkout/
    └── route.js        # POST orders
```

## 📦 Environment Variables

**File**: `.env.local` (create from .env.example)
```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
# Add your API keys, payment gateway keys, etc.
```

## 🔍 Debugging Tips

### View Cart State in Console
```javascript
// In browser console:
localStorage.getItem('vastrika-cart')
// Shows cart data as JSON
```

### Check Tailwind Classes
- DevTools → Inspect Element
- Look for `class` attribute
- All Tailwind classes available in `tailwind.config.js`

## 🚀 Performance Tips

### Images
- Use WebP format when possible
- Compress images before uploading
- Use Next.js Image component for optimization

### Code
- Lazy load components with `dynamic`
- Code split per page automatically
- Check bundle size: `npm run build`

### Caching
- Build times improve with caching
- Clear `.next` folder if needed: `rm -rf .next`

## 📱 Mobile Testing

### Test on Real Device
```bash
# Find your computer's IP:
# Windows: ipconfig (look for IPv4)
# Mac: ifconfig (look for inet)

# Then visit:
http://YOUR-IP:3000
```

### Common Mobile Issues
- Hamburger menu not visible? Check viewport meta tag in `layout.jsx`
- Touch events not working? Use onClick handlers (React handles both)
- Images too large? Optimize with `next/image`

## 🔐 Security Notes

### Cart Data
- Stored in localStorage (client-side)
- Don't store sensitive data here
- Payment info should never be in cart

### Environment Variables
- Never commit `.env.local`
- Add to `.gitignore`
- Use `.env.example` for template

## 📚 Next.js Specific

### Dynamic Routes
```javascript
// File: src/app/product/[id]/page.jsx
import { useParams } from 'next/navigation';

export default function Page() {
  const params = useParams();
  const id = params.id;  // Get dynamic parameter
}
```

### Link Navigation
```jsx
import Link from 'next/link';

<Link href="/products">
  Shop Now
</Link>

// With dynamic routes:
<Link href={`/product/${product.id}`}>
  View Product
</Link>
```

## 🐛 Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Tailwind styles not applied | Check `globals.css` has @tailwind directives |
| Images not loading | Verify image URL is accessible |
| Cart not persisting | Check localStorage in DevTools |
| Mobile menu not working | Check useState hook in Header.jsx |
| Promo code not working | Verify code in cart/page.jsx handleApplyPromo |

## 📞 Quick Command Reference

```bash
npm install              # Install dependencies
npm run dev             # Start development server
npm run build           # Build for production
npm start               # Start production server
npm run lint            # Check code quality
rm -rf .next            # Clear build cache
rm -rf node_modules     # Clear dependencies (then npm install)
```

## 🎉 You're Ready!

You now have all the information needed to customize and extend the Vastrika Boutique website. Happy coding!
