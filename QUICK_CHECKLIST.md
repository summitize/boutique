# Quick Checklist for Next Steps

Print this out or keep it handy while following IMPLEMENTATION_STEPS.md

## PHASE 1: BACKEND SETUP ⚙️

### External Services Setup
- [ ] Create Supabase project at supabase.com
- [ ] Run DATABASE_SCHEMA.sql in Supabase SQL Editor
- [ ] Copy Supabase API keys (URL, anon key, service role key)
- [ ] Setup Google OAuth in Google Cloud Console
- [ ] Get Google Client ID and Secret
- [ ] Create Cloudinary account at cloudinary.com
- [ ] Copy Cloudinary API credentials

### Local Configuration
- [ ] Generate NEXTAUTH_SECRET (run PowerShell command)
- [ ] Create/update `.env.local` file with ALL values:
  ```
  ✓ NEXT_PUBLIC_SUPABASE_URL
  ✓ NEXT_PUBLIC_SUPABASE_ANON_KEY
  ✓ SUPABASE_SERVICE_ROLE_KEY
  ✓ NEXTAUTH_SECRET
  ✓ NEXTAUTH_URL=http://localhost:3000
  ✓ GOOGLE_CLIENT_ID
  ✓ GOOGLE_CLIENT_SECRET
  ✓ NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
  ✓ CLOUDINARY_API_KEY
  ✓ CLOUDINARY_API_SECRET
  ```

### Verification
- [ ] Run `npm install` (installs dependencies)
- [ ] Run `npm run dev` (starts dev server)
- [ ] Visit `http://localhost:3000` (no errors)
- [ ] Check browser console (no red errors)

---

## PHASE 2: AUTH PAGES & LAYOUTS 🔐

### Files to Create/Update
- [ ] Update `src/app/layout.jsx` - Add NextAuth provider
- [ ] Create `src/app/auth/login/page.tsx` - Login form
- [ ] Create `src/app/auth/signup/page.tsx` - Signup form
- [ ] Create `src/app/account/page.tsx` - User dashboard
- [ ] Create `src/app/auth/error/page.tsx` - Error page

### Test URLs
- [ ] `http://localhost:3000/auth/login` - Works?
- [ ] `http://localhost:3000/auth/signup` - Works?
- [ ] Signup creates user? (check Supabase `users` table)
- [ ] Can login? (check session in browser DevTools)

---

## PHASE 3: ADMIN DASHBOARD 👨‍💼

### Files to Create
- [ ] Create `src/app/admin/layout.tsx` - Admin sidebar
- [ ] Create `src/app/admin/page.tsx` - Dashboard home
- [ ] Create `src/app/admin/products/page.tsx` - Product list
- [ ] Create `src/app/admin/products/new/page.tsx` - Add product form
- [ ] Create `src/app/admin/products/[id]/page.tsx` - Edit product form
- [ ] Create `src/app/admin/orders/page.tsx` - Orders list
- [ ] Create `src/app/admin/categories/page.tsx` - Categories (optional)

### Test URLs (as admin user)
- [ ] `http://localhost:3000/admin` - Access admin?
- [ ] Create new product with image
- [ ] Does image upload to Cloudinary?
- [ ] Does product appear in database?
- [ ] Can edit product?
- [ ] Can delete product?

---

## PHASE 4: API INTEGRATION 🔌

### Files to Convert & Update
- [ ] Convert `src/app/products/page.jsx` → TypeScript, use API
- [ ] Convert `src/app/product/[id]/page.jsx` → TypeScript, use API
- [ ] Convert `src/app/cart/page.jsx` → TypeScript, use API
- [ ] Convert `src/app/checkout/page.jsx` → TypeScript, use API
- [ ] Convert `src/components/ProductCard.jsx` → TypeScript, use API

### Test Shopping Flow
- [ ] Login → Add product to cart → Cart shows?
- [ ] Cart syncs to database? (refresh page, still there?)
- [ ] Checkout → Create order → Order in database?
- [ ] Order confirmation page shows?
- [ ] Can view order history? (`/account/orders`)

---

## PHASE 5: TESTING ✅

### Authentication Tests
- [ ] Sign up with email ✓
- [ ] Login with email ✓
- [ ] Google OAuth works ✓
- [ ] Protected pages redirect ✓
- [ ] Admin pages check role ✓

### Shopping Tests
- [ ] Browse products (from database) ✓
- [ ] Filter products ✓
- [ ] Add to cart (database sync) ✓
- [ ] Checkout process ✓
- [ ] Order created in database ✓
- [ ] Can view order history ✓

### Admin Tests
- [ ] Create product ✓
- [ ] Upload image ✓
- [ ] Edit product ✓
- [ ] Delete product ✓
- [ ] View all orders ✓
- [ ] Change order status ✓

### Performance Tests
- [ ] No console errors ✓
- [ ] Pages load quickly ✓
- [ ] Images optimize ✓
- [ ] Responsive on mobile ✓

---

## PHASE 6: DEPLOYMENT 🚀

### Pre-Deployment
- [ ] Run `npm run build` - No errors?
- [ ] Run `npm run start` - Works?
- [ ] No TypeScript errors: `npm run type-check`
- [ ] Code committed to Git

### Deploy to Vercel
- [ ] Push to GitHub
- [ ] Create Vercel project
- [ ] Add environment variables
- [ ] Deploy
- [ ] Configure custom domain
- [ ] Update Google OAuth redirect URIs

### Post-Deployment
- [ ] Site accessible at custom domain ✓
- [ ] HTTPS working (green lock) ✓
- [ ] Authentication working ✓
- [ ] Products loading ✓
- [ ] Orders working ✓

---

## 📊 PROGRESS TRACKER

**Overall Progress:**
- [ ] Phase 1: Backend Setup (20%)
- [ ] Phase 2: Auth Pages (20%)
- [ ] Phase 3: Admin Dashboard (20%)
- [ ] Phase 4: API Integration (20%)
- [ ] Phase 5: Testing (10%)
- [ ] Phase 6: Deployment (10%)

**Estimated Timeline:**
- Phase 1: 1-2 hours (mostly waiting for external services)
- Phase 2: 2-3 hours
- Phase 3: 2-3 hours
- Phase 4: 3-4 hours
- Phase 5: 1-2 hours
- Phase 6: 1-2 hours
- **Total: 10-16 hours of work**

---

## 🆘 HELP RESOURCES

If stuck on Phase X:
- Check [IMPLEMENTATION_STEPS.md](./IMPLEMENTATION_STEPS.md) - Detailed step-by-step
- Check [BACKEND_SETUP.md](./BACKEND_SETUP.md) - Setup troubleshooting
- Check [MIGRATION_CHECKLIST.md](./MIGRATION_CHECKLIST.md) - Code examples
- Check browser DevTools → Console (client errors)
- Check terminal output (server errors)

---

## 🎯 START HERE

**Right now, do this:**

1. Follow PHASE 1 (Backend Setup) from [IMPLEMENTATION_STEPS.md](./IMPLEMENTATION_STEPS.md)
2. It takes 1-2 hours but is prerequisite for everything else
3. Come back to this checklist and check off PHASE 1 items
4. Then move to PHASE 2

**Don't skip phases - they build on each other!**
