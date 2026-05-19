# Complete Implementation Guide - Step by Step

Follow this guide in order. Each phase has clear actions and verification steps.

---

## 🔷 PHASE 1: BACKEND SETUP (Prerequisites - Do This First!)

### Step 1.1: Create Supabase Project

**Actions:**
1. Go to [supabase.com](https://supabase.com)
2. Sign in or create account
3. Click "New project"
4. Fill form:
   - **Name**: `vastrika-prod` (or similar)
   - **Database password**: Generate strong password, save it!
   - **Region**: Choose closest to your location
   - **Pricing plan**: Free tier is fine
5. Click "Create new project"
6. Wait 2-3 minutes for initialization

**Verification:**
- You see the Supabase dashboard
- Project shows as "Active"

---

### Step 1.2: Run Database Schema

**Actions:**
1. In Supabase dashboard, go to **SQL Editor** (left sidebar)
2. Click **New Query**
3. Open `DATABASE_SCHEMA.sql` from your project
4. Copy ALL content
5. Paste into Supabase SQL Editor
6. Click **RUN** button
7. Wait for completion (watch for green checkmark)

**Verification:**
- You see success message
- Tables appear in **Table Editor** when you click it

---

### Step 1.3: Get Supabase API Keys

**Actions:**
1. In Supabase dashboard, go to **Settings → API** (left sidebar)
2. Copy three values:
   - `Project URL` → Save as `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` key → Save as `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role secret` → Save as `SUPABASE_SERVICE_ROLE_KEY`

**Verification:**
- You have 3 long strings starting with `https://` and `eyJ...`

---

### Step 1.4: Setup Google OAuth

**Actions:**

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create new project:
   - Click project dropdown → "New Project"
   - Name: `Vastrika Boutique`
   - Click "Create"
   - Wait for creation

3. Enable Google+ API:
   - Go to **APIs & Services → Library**
   - Search for "Google+ API"
   - Click it → Click "Enable"

4. Create OAuth credentials:
   - Go to **APIs & Services → Credentials**
   - Click "Create Credentials → OAuth client ID"
   - Choose "Web application"
   - Add authorized redirect URIs (click "Add URI"):
     - `http://localhost:3000/api/auth/callback/google` (for development)
     - `https://yourdomain.com/api/auth/callback/google` (for production - replace with your domain)
   - Click "Create"

5. Copy the credentials:
   - You'll see a popup with Client ID and Client Secret
   - Save them!
   - If popup closes, go to **Credentials** and click on your OAuth app

**Verification:**
- You have `Client ID` and `Client Secret` saved

---

### Step 1.5: Setup Cloudinary

**Actions:**

1. Go to [cloudinary.com](https://cloudinary.com)
2. Sign up or log in
3. Go to **Dashboard** (main page)
4. Copy three values:
   - `Cloud Name` → Save as `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`
   - Click **API Keys** tab:
     - `API Key` → Save as `CLOUDINARY_API_KEY`
     - `API Secret` → Save as `CLOUDINARY_API_SECRET`

**Verification:**
- You have all 3 Cloudinary values

---

### Step 1.6: Generate NextAuth Secret

**Actions:**

On Windows PowerShell:
```powershell
# Generate a random secret
$randomBytes = New-Object byte[] 32
[Security.Cryptography.RNGCryptoServiceProvider]::Create().GetBytes($randomBytes)
$secret = [Convert]::ToBase64String($randomBytes)
Write-Host $secret
```

Copy the output (long base64 string).

**Verification:**
- You have a random string to use as `NEXTAUTH_SECRET`

---

### Step 1.7: Fill .env.local

**Actions:**

1. Open project in VS Code
2. Open `.env.local` (create if doesn't exist)
3. Fill in ALL values from steps above:

```env
# Supabase (from Step 1.3)
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...xxxxx
SUPABASE_SERVICE_ROLE_KEY=eyJ...xxxxx

# NextAuth (from Step 1.6)
NEXTAUTH_SECRET=xxxxx (paste the base64 string)
NEXTAUTH_URL=http://localhost:3000

# Google OAuth (from Step 1.4)
GOOGLE_CLIENT_ID=xxxxx...apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=xxxxx

# Cloudinary (from Step 1.5)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=xxxxx
CLOUDINARY_API_KEY=xxxxx
CLOUDINARY_API_SECRET=xxxxx

# Admin Setup
ADMIN_EMAIL=admin@vastrika.com
ADMIN_PASSWORD_HASH=

# Site Config
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_NAME=Vastrika Boutique
```

**Verification:**
- All values are filled in
- No `xxxxx` placeholders remain
- No quotes around values (except if value contains spaces)

---

### Step 1.8: Verify Backend Setup

**Actions:**

In VS Code terminal:
```powershell
# Test Supabase connection
npm install

# Start dev server
npm run dev

# Visit this URL in browser
# http://localhost:3000
```

**Verification:**
- No red errors in terminal
- Website loads at localhost:3000
- No "environment variable" errors

---

## ✅ PHASE 1 COMPLETE

Before moving to Phase 2, confirm:
- [ ] Supabase project created
- [ ] Database schema running (no SQL errors)
- [ ] All API keys in `.env.local`
- [ ] Dev server running without errors

**If you have errors:**
- Check [BACKEND_SETUP.md](./BACKEND_SETUP.md) Troubleshooting section
- Make sure ALL environment variables are filled in
- Verify no typos in URLs and keys

---

## 🔷 PHASE 2: CREATE AUTH PAGES & LAYOUTS

Once Phase 1 is working, proceed here.

### Step 2.1: Update Root Layout to Add NextAuth Provider

**File to update:** `src/app/layout.jsx`

This wraps the entire app with authentication provider.

**Actions:**
1. Open `src/app/layout.jsx`
2. Replace the entire file with the updated version (see MIGRATION_CHECKLIST.md for code)
3. Save the file

**Verification:**
- No red squiggles in VS Code
- Dev server still running

---

### Step 2.2: Create Login Page

**File to create:** `src/app/auth/login/page.tsx`

**Actions:**
1. Create folder: `src/app/auth`
2. Create file: `src/app/auth/login/page.tsx`
3. Implement login form with:
   - Email input
   - Password input
   - "Sign in with Google" button
   - Sign up link
4. Use `next-auth/react` for login logic

**Verification:**
- Visit `http://localhost:3000/auth/login`
- Form displays without errors
- Can enter email and password

---

### Step 2.3: Create Signup Page

**File to create:** `src/app/auth/signup/page.tsx`

**Actions:**
1. Create file: `src/app/auth/signup/page.tsx`
2. Implement signup form with:
   - Name input
   - Email input
   - Password input
   - Confirm password input
   - Terms checkbox
   - Submit button
3. Add validation with Zod
4. Hash password with bcryptjs
5. Save user to Supabase

**Verification:**
- Visit `http://localhost:3000/auth/signup`
- Form displays
- Can fill and submit (watch for errors)

---

### Step 2.4: Create User Account Dashboard

**File to create:** `src/app/account/page.tsx`

**Actions:**
1. Create folder: `src/app/account`
2. Create file: `src/app/account/page.tsx`
3. Show:
   - User name and email
   - Order history summary
   - Quick links (Profile, Orders, Addresses)
4. Use `useSession()` to get user data
5. Require authentication (redirect to login if not logged in)

**Verification:**
- Visit `http://localhost:3000/account` (while logged in)
- See user info and orders
- Not logged in? Redirects to login page

---

## 🔷 PHASE 3: CREATE ADMIN DASHBOARD

### Step 3.1: Create Admin Layout

**File to create:** `src/app/admin/layout.tsx`

**Actions:**
1. Create folder: `src/app/admin`
2. Create file: `src/app/admin/layout.tsx`
3. Create sidebar with links:
   - Dashboard
   - Products
   - Orders
   - Categories
   - Coupons
4. Check admin role (redirect if not admin)
5. Add logout button

**Verification:**
- Visit `http://localhost:3000/admin` (while logged in as admin)
- See sidebar navigation
- Not admin? Redirects to home page

---

### Step 3.2: Create Products Admin Page

**File to create:** `src/app/admin/products/page.tsx`

**Actions:**
1. Create file: `src/app/admin/products/page.tsx`
2. Show list of all products
3. Add buttons:
   - "Create New" (opens form)
   - "Edit" per product
   - "Delete" per product
4. Fetch products from API: `GET /api/products`
5. Delete products via API: `DELETE /api/products/[id]`

**Verification:**
- Visit `http://localhost:3000/admin/products`
- See product list
- Buttons work (though forms not built yet)

---

### Step 3.3: Create Product Form

**File to create:** `src/app/admin/products/new/page.tsx` and `src/app/admin/products/[id]/page.tsx`

**Actions:**
1. Create new product form with fields:
   - Name
   - Description
   - Price & Original Price
   - Discount %
   - Category (dropdown)
   - Sizes (multi-select)
   - Colors (multi-select)
   - Stock
   - Images (drag-drop upload)
   - Featured (checkbox)
   - Trending (checkbox)
2. Use Cloudinary for image upload
3. POST to `/api/products` on submit
4. Redirect to products list on success

**Verification:**
- Can create new product
- Can upload images
- Product appears in list
- Can edit existing product

---

### Step 3.4: Create Orders Admin Page

**File to create:** `src/app/admin/orders/page.tsx`

**Actions:**
1. Create file: `src/app/admin/orders/page.tsx`
2. Show list of all orders:
   - Order ID
   - Customer name
   - Total amount
   - Status (pending, shipped, etc.)
   - Date
3. Fetch from API: `GET /api/orders`
4. Add ability to change status (dropdown/button)
5. Click to see order details

**Verification:**
- Visit `http://localhost:3000/admin/orders`
- See orders list (empty if no test orders yet)
- Can click order to see details

---

## 🔷 PHASE 4: INTEGRATE API INTO EXISTING PAGES

### Step 4.1: Update Products Page

**File to update:** `src/app/products/page.jsx` → Convert to `page.tsx`

**Actions:**
1. Convert to TypeScript (`.tsx`)
2. Replace static product data with API call:
   ```tsx
   const res = await fetch('/api/products');
   const { data } = await res.json();
   ```
3. Fetch filtered products based on query params
4. Keep existing filtering logic, just use API data

**Verification:**
- Visit `/products`
- Products load from database
- Filtering still works

---

### Step 4.2: Update Product Detail Page

**File to update:** `src/app/product/[id]/page.jsx` → `page.tsx`

**Actions:**
1. Convert to TypeScript
2. Fetch product from API: `GET /api/products/[id]`
3. Display product images from Cloudinary
4. Update "Add to Cart" to call API for logged-in users

**Verification:**
- Visit `/product/123` (valid product ID)
- Product details load from database
- Images display correctly

---

### Step 4.3: Update Cart Page

**File to update:** `src/app/cart/page.jsx` → `page.tsx`

**Actions:**
1. Convert to TypeScript
2. For logged-in users: fetch cart from API `GET /api/cart`
3. For guests: use localStorage (keep existing logic)
4. Update quantities via API `PUT /api/cart/[id]`
5. Remove items via API `DELETE /api/cart/[id]`

**Verification:**
- Login and add item to cart
- Visit `/cart`
- See cart items from database
- Can change quantity
- Can remove items

---

### Step 4.4: Update Checkout Page

**File to update:** `src/app/checkout/page.jsx` → `page.tsx`

**Actions:**
1. Convert to TypeScript
2. Load user addresses from API `GET /api/addresses` (need to create this API)
3. Allow selecting or adding new address
4. Validate coupon code via API `POST /api/coupons/validate`
5. Create order via API `POST /api/orders`
6. Show order confirmation

**Verification:**
- Go through checkout flow
- Order created in database
- Redirects to success page

---

## 🔷 PHASE 5: TESTING

### Test 5.1: Authentication

**Actions:**
1. Try signup at `/auth/signup`
2. Create account with email/password
3. Check Supabase - user appears in `users` table
4. Try login at `/auth/login`
5. Test Google OAuth
6. Log out (should clear session)
7. Try accessing `/admin` without login (should redirect)

**Verification:**
- ✅ Can sign up
- ✅ Can log in
- ✅ Can use Google OAuth
- ✅ Protected pages redirect to login

---

### Test 5.2: Shopping Flow

**Actions:**
1. Login
2. Browse products (should load from database)
3. Add item to cart
4. Go to `/cart`
5. See item in cart (from database, not localStorage)
6. Change quantity
7. Remove item
8. Add another item
9. Go to checkout
10. Complete order

**Verification:**
- ✅ Products load from database
- ✅ Cart persists in database
- ✅ Order created in database
- ✅ Cart cleared after order

---

### Test 5.3: Admin Features

**Actions:**
1. Create test admin account (manually set role in Supabase)
2. Login as admin
3. Go to `/admin`
4. Create new product with image
5. Edit product
6. Delete product
7. Manage orders (change status)

**Verification:**
- ✅ Can access admin dashboard
- ✅ Can create products with images
- ✅ Can edit and delete
- ✅ Can manage orders

---

## 🔷 PHASE 6: DEPLOY TO VERCEL

### Deploy 6.1: Prepare for Deployment

**Actions:**
1. Make sure everything builds:
   ```powershell
   npm run build
   npm run start
   ```
2. Fix any TypeScript errors
3. Push code to GitHub:
   ```powershell
   git add .
   git commit -m "Full-stack ready for deployment"
   git push origin main
   ```

**Verification:**
- ✅ Build succeeds
- ✅ No TypeScript errors
- ✅ Code pushed to Git

---

### Deploy 6.2: Setup on Vercel

**Actions:**
1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "Add New → Project"
4. Select your repository
5. Click "Import"
6. Configure environment variables:
   - Add all values from `.env.local`
   - Click "Environment Variables"
   - Add each one

**Verification:**
- ✅ Project connected to GitHub
- ✅ All env vars configured

---

### Deploy 6.3: Deploy & Configure Domain

**Actions:**
1. Click "Deploy" button
2. Wait for build to complete (5-10 min)
3. Once done, go to Vercel project settings
4. Add custom domain
5. Update DNS settings with your domain registrar
6. Update Google OAuth redirect URIs with new domain

**Verification:**
- ✅ Site accessible at `https://yourdomain.com`
- ✅ HTTPS working (green lock icon)
- ✅ OAuth working with new domain

---

## ✅ ALL COMPLETE!

Your Vastrika Boutique full-stack application is now live with:
- ✅ User authentication (email, Google, Facebook)
- ✅ Product management (admin can add/edit/delete)
- ✅ Shopping cart (database-synced)
- ✅ Order management
- ✅ Image uploads
- ✅ Coupon system
- ✅ Production deployment

---

## 📝 Next Enhancements

Consider adding:
1. Payment processing (Stripe, Razorpay)
2. Email notifications
3. SMS order updates
4. Product reviews
5. Wishlist feature
6. Advanced analytics
7. Inventory alerts
8. Multi-language support

---

## ⚠️ Troubleshooting Quick Reference

| Problem | Solution |
|---------|----------|
| "Cannot find module" | Run `npm install` |
| Environment variables not loading | Restart dev server (`npm run dev`) |
| Database connection error | Check SUPABASE_URL and keys in `.env.local` |
| OAuth redirect error | Check redirect URI matches in Google Console |
| Image upload fails | Check CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET |
| TypeScript errors | Run `npm run type-check` to see all errors |
| Build fails on Vercel | Check build logs in Vercel dashboard |

---

Start with **PHASE 1** and work through systematically. Each phase depends on the previous one!
