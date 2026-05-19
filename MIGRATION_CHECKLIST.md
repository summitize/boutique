# Frontend to Full-Stack Migration Checklist

This guide helps convert the existing frontend-only application to work with the new full-stack backend.

## 📋 Phase 1: Setup & Configuration (Complete First)

- [ ] Follow [BACKEND_SETUP.md](./BACKEND_SETUP.md) completely
- [ ] Install all new dependencies: `npm install`
- [ ] Configure all environment variables in `.env.local`
- [ ] Test backend API endpoints are working
- [ ] Verify database schema is created
- [ ] Create admin user account
- [ ] Test OAuth credentials with localhost

## 🔄 Phase 2: Layout and Provider Setup

### 2.1 Update Root Layout
- [ ] Convert `src/app/layout.jsx` to `src/app/layout.tsx`
- [ ] Add NextAuth provider wrapper
- [ ] Add Supabase session provider
- [ ] Keep existing Header and Footer components

**Code snippet:**
```tsx
// src/app/layout.tsx
'use client';

import { SessionProvider } from 'next-auth/react';
import { ReactNode } from 'react';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html>
      <body>
        <SessionProvider>
          {children}
        </SessionProvider>
      </body>
    </html>
  );
}
```

### 2.2 Create Pages Wrapper Component
- [ ] Create wrapper components for authentication check
- [ ] Add useSession hook to protected pages

## 🔐 Phase 3: Authentication Pages

### 3.1 Create Login Page
- [ ] Create `src/app/auth/login/page.tsx`
- [ ] Implement email/password login form
- [ ] Add Google OAuth button
- [ ] Add Facebook OAuth button (optional)
- [ ] Add signup link

### 3.2 Create Signup Page
- [ ] Create `src/app/auth/signup/page.tsx`
- [ ] Implement registration form
- [ ] Add validation with Zod
- [ ] Add password confirmation
- [ ] Hash password with bcryptjs

### 3.3 Create Auth Error Page
- [ ] Create `src/app/auth/error/page.tsx`
- [ ] Display authentication errors

## 🛍️ Phase 4: Product Integration

### 4.1 Update Product Data
- [ ] Migrate existing products to Supabase
- [ ] Generate product IDs (use UUIDs)
- [ ] Upload product images to Cloudinary
- [ ] Create categories in database
- [ ] Set pricing and discounts

**SQL to add products:**
```sql
INSERT INTO products (name, description, price, original_price, 
discount, category_id, sizes, colors, stock, rating, reviews) 
VALUES (...)
```

### 4.2 Update Products Page
- [ ] Convert `src/app/products/page.jsx` to `.tsx`
- [ ] Replace static data with API call
- [ ] Update filters to use API
- [ ] Add loading state
- [ ] Add error handling

**Code update:**
```tsx
// Fetch from API instead of local data
const res = await fetch('/api/products?category=' + categoryId);
const { data } = await res.json();
```

### 4.3 Update Product Detail Page
- [ ] Convert `src/app/product/[id]/page.jsx` to `.tsx`
- [ ] Fetch product from API
- [ ] Add dynamic image gallery
- [ ] Update cart add button to call API

## 🛒 Phase 5: Shopping Cart Integration

### 5.1 Update Cart Store
- [ ] Modify `src/lib/store.js` to sync with database when logged in
- [ ] Add function to load cart from API on login
- [ ] Add function to sync cart to API on logout
- [ ] Keep localStorage as fallback for guest users

**Store modifications:**
```js
// Load from API when user is authenticated
const loadCartFromDatabase = async (userId) => {
  const res = await fetch('/api/cart');
  const { data } = await res.json();
  set({ items: data.items });
};
```

### 5.2 Update Cart Page
- [ ] Convert `src/app/cart/page.jsx` to `.tsx`
- [ ] Load cart from API for authenticated users
- [ ] Show guest warning for non-authenticated users
- [ ] Update quantity calls to use API
- [ ] Update remove item to use API

### 5.3 Update ProductCard Component
- [ ] Update add to cart to use API for authenticated users
- [ ] Add authentication check
- [ ] Redirect to login if not authenticated

## 💳 Phase 6: Checkout Integration

### 6.1 Create Address Management
- [ ] Create `src/app/account/addresses/page.tsx`
- [ ] Fetch addresses from API
- [ ] Add new address form
- [ ] Edit/delete address functionality

### 6.2 Update Checkout Page
- [ ] Convert `src/app/checkout/page.jsx` to `.tsx`
- [ ] Load user's addresses from API
- [ ] Add coupon code validation via API
- [ ] Create order via API
- [ ] Add payment method selection (PayPal, Razorpay coming soon)
- [ ] Redirect to success page after order

### 6.3 Create Order Confirmation Page
- [ ] Show order number
- [ ] Show order total
- [ ] Show estimated delivery
- [ ] Add "View Order" link

## 👤 Phase 7: User Account Pages

### 7.1 Create Account Dashboard
- [ ] Create `src/app/account/page.tsx`
- [ ] Show user profile info
- [ ] Show order history
- [ ] Add quick links to settings

### 7.2 Create Order History Page
- [ ] Create `src/app/account/orders/page.tsx`
- [ ] Fetch orders from API
- [ ] Show order list with status
- [ ] Add order detail view
- [ ] Add order tracking

### 7.3 Create Profile Settings Page
- [ ] Create `src/app/account/profile/page.tsx`
- [ ] Show user information
- [ ] Allow profile editing
- [ ] Add password change option
- [ ] Add logout button

## 👨‍💼 Phase 8: Admin Dashboard

### 8.1 Create Admin Layout
- [ ] Create `src/app/admin/layout.tsx`
- [ ] Add admin navigation sidebar
- [ ] Check admin role in middleware
- [ ] Add logout in admin header

### 8.2 Create Admin Products Page
- [ ] Create `src/app/admin/products/page.tsx`
- [ ] List all products
- [ ] Add search and filters
- [ ] Add create/edit/delete buttons
- [ ] Show product images

### 8.3 Create Product Form
- [ ] Create `src/app/admin/products/[id]/page.tsx`
- [ ] Create product form component
- [ ] Add image upload with Cloudinary
- [ ] Add form validation
- [ ] Add save/cancel buttons

### 8.4 Create Orders Page
- [ ] Create `src/app/admin/orders/page.tsx`
- [ ] List all orders
- [ ] Show order status
- [ ] Allow status updates
- [ ] Show order details modal

### 8.5 Create Categories Page
- [ ] Create `src/app/admin/categories/page.tsx`
- [ ] List categories
- [ ] Add/edit/delete categories

### 8.6 Create Coupons Page
- [ ] Create `src/app/admin/coupons/page.tsx`
- [ ] List coupons
- [ ] Add/edit/delete coupons
- [ ] Show usage statistics

## 🔧 Phase 9: Utilities & Hooks

### 9.1 Create Custom Hooks
- [ ] `useAuth()` - Get current user and session
- [ ] `useCart()` - Manage cart operations
- [ ] `useOrders()` - Manage orders
- [ ] `useProducts()` - Fetch products

### 9.2 Create API Helpers
- [ ] `fetchProducts(filters)` - Get products with filters
- [ ] `addToCart(product)` - Add item to cart
- [ ] `createOrder(order)` - Create order
- [ ] `updateOrderStatus(orderId, status)` - Admin update

## 🎨 Phase 10: Styling & Branding

- [ ] Verify all Tailwind colors are applied
- [ ] Update favicon and metadata
- [ ] Update og:image for social sharing
- [ ] Review responsive design
- [ ] Test on mobile devices
- [ ] Add loading skeletons
- [ ] Add empty states
- [ ] Update toast notifications

## ✅ Phase 11: Testing

### 11.1 Frontend Testing
- [ ] Test all pages load correctly
- [ ] Test responsive design
- [ ] Test form validations
- [ ] Test navigation
- [ ] Test error states

### 11.2 Authentication Testing
- [ ] Test email/password signup
- [ ] Test email/password login
- [ ] Test Google OAuth
- [ ] Test Facebook OAuth (optional)
- [ ] Test logout
- [ ] Test session persistence

### 11.3 Shopping Flow Testing
- [ ] Test product browsing
- [ ] Test product filtering
- [ ] Test adding to cart
- [ ] Test cart updates
- [ ] Test checkout process
- [ ] Test order creation
- [ ] Test order history

### 11.4 Admin Testing
- [ ] Test admin access (non-admin redirected)
- [ ] Test product creation
- [ ] Test product editing
- [ ] Test product deletion
- [ ] Test image uploads
- [ ] Test order status updates

### 11.5 API Testing
- [ ] Test all API endpoints
- [ ] Test authentication errors
- [ ] Test validation errors
- [ ] Test 404 errors
- [ ] Test rate limiting

## 🚀 Phase 12: Optimization & Deployment

### 12.1 Performance Optimization
- [ ] Enable image optimization in next.config.js
- [ ] Add code splitting
- [ ] Minify CSS/JS
- [ ] Optimize database queries
- [ ] Add caching headers

### 12.2 Security Audit
- [ ] Verify HTTPS
- [ ] Check CORS configuration
- [ ] Verify RLS policies
- [ ] Check password hashing
- [ ] Review API permissions
- [ ] Test against SQL injection

### 12.3 Pre-Deployment
- [ ] Run `npm run build`
- [ ] Fix all TypeScript errors
- [ ] Fix all ESLint warnings
- [ ] Run linter: `npm run lint`
- [ ] Test production build locally

### 12.4 Deploy to Vercel
- [ ] Push code to Git repository
- [ ] Connect to Vercel
- [ ] Configure environment variables
- [ ] Deploy production
- [ ] Follow [PRODUCTION_DEPLOYMENT.md](./PRODUCTION_DEPLOYMENT.md)

## 📝 Notes & Considerations

### Data Migration
- Existing frontend used static products data
- Need to manually add products to Supabase
- Or write migration script to import old data

### Backward Compatibility
- Existing URLs should continue to work
- Old cart data (localStorage) should migrate to database on login
- Existing bookmarks/links should still work

### Browser Support
- Support all modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile-first responsive design
- Test on various devices

### Performance Targets
- Lighthouse score: 90+
- FCP: < 1.5s
- LCP: < 2.5s
- CLS: < 0.1

## 🎯 Success Criteria

✅ All features working end-to-end
✅ All tests passing
✅ All pages responsive
✅ No console errors
✅ Performance targets met
✅ Security audit passed
✅ Admin can manage products
✅ Users can complete orders
✅ Orders persist in database
✅ OAuth working correctly

## 🆘 Need Help?

If you get stuck:
1. Check the [BACKEND_SETUP.md](./BACKEND_SETUP.md) for environment setup
2. Review the API documentation for endpoint details
3. Check TypeScript error messages for type issues
4. Enable verbose logging in development
5. Check browser console for client-side errors
6. Review Supabase dashboard for database issues
