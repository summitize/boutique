# Full-Stack Upgrade Setup Guide

This guide covers the complete setup for the upgraded Vastrika Boutique full-stack application with authentication, database, and admin CMS.

## Prerequisites

- Node.js 18+ and npm/yarn
- Supabase account (free tier available)
- Cloudinary account (free tier available)
- Google OAuth credentials
- Facebook OAuth credentials (optional)

## Step 1: Environment Setup

### 1.1 Copy environment template
```bash
cp .env.example .env.local
```

### 1.2 Set up Supabase

1. Go to [supabase.com](https://supabase.com) and create a new project
2. In the Supabase dashboard, go to **Settings → API Keys** and copy:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`

3. In the Supabase **SQL Editor**, run the entire content of `DATABASE_SCHEMA.sql` to create the database schema

4. Update `.env.local` with these values

### 1.3 Set up Authentication with NextAuth

1. Generate a secret key:
```bash
openssl rand -base64 32
```

2. Add to `.env.local`:
```
NEXTAUTH_SECRET=<generated-secret>
NEXTAUTH_URL=http://localhost:3000
```

### 1.4 Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project
3. Enable Google+ API
4. Create OAuth 2.0 credentials (Web application)
5. Add authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
6. Copy Client ID and Client Secret to `.env.local`:
```
GOOGLE_CLIENT_ID=<your-client-id>
GOOGLE_CLIENT_SECRET=<your-client-secret>
```

### 1.5 Facebook OAuth Setup (Optional)

1. Go to [Facebook Developers](https://developers.facebook.com)
2. Create a new app
3. Set up Facebook Login product
4. Add valid OAuth Redirect URIs: `http://localhost:3000/api/auth/callback/facebook`
5. Copy App ID and App Secret to `.env.local`:
```
FACEBOOK_CLIENT_ID=<your-app-id>
FACEBOOK_CLIENT_SECRET=<your-app-secret>
```

### 1.6 Cloudinary Setup

1. Go to [Cloudinary](https://cloudinary.com)
2. Create a free account
3. In the dashboard, copy:
   - Cloud Name
   - API Key
   - API Secret

4. Add to `.env.local`:
```
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=<your-cloud-name>
CLOUDINARY_API_KEY=<your-api-key>
CLOUDINARY_API_SECRET=<your-api-secret>
```

## Step 2: Install Dependencies

```bash
npm install
# or
yarn install
```

## Step 3: Create Admin User

To create an admin user for the first time:

1. Create a regular user account through the signup page
2. In Supabase, go to **Table Editor → users**
3. Find your newly created user
4. Change the `role` column from `'user'` to `'admin'`

## Step 4: Database Initialization

### 4.1 Add Initial Product Categories

In Supabase SQL Editor, run:

```sql
INSERT INTO categories (name, slug, description) VALUES
('Cord Sets', 'cord-sets', 'Comfortable and stylish cord sets'),
('Punjabi Dresses', 'punjabi-dresses', 'Traditional Punjabi suits and dresses'),
('Kurtis', 'kurtis', 'Elegant kurtis for every occasion'),
('Kids Wear', 'kids-wear', 'Adorable traditional wear for kids'),
('Festive Collection', 'festive-collection', 'Special festive occasion wear');
```

### 4.2 Add Initial Coupons

```sql
INSERT INTO coupons (code, discount_type, discount_value, valid_from, valid_until, is_active) VALUES
('VASTRIKA10', 'percentage', 10, NOW(), NOW() + INTERVAL '1 year', TRUE),
('WELCOME20', 'percentage', 20, NOW(), NOW() + INTERVAL '1 year', TRUE);
```

## Step 5: Running the Application

### Development Mode
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Building for Production
```bash
npm run build
npm run start
```

## Step 6: Testing the Features

### 6.1 Test Authentication
1. Go to `/auth/login`
2. Sign up with email/password
3. Test Google OAuth login
4. Verify session persistence

### 6.2 Test Shopping Cart
1. Add items to cart on product pages
2. Verify cart persists after login (stored in Supabase)
3. Check cart sync across devices

### 6.3 Test Admin Dashboard
1. Log in as admin user
2. Navigate to `/admin`
3. Create a new product
4. Upload product images
5. View order management

### 6.4 Test Checkout
1. Add items to cart
2. Go to checkout
3. Apply a coupon code (e.g., `VASTRIKA10`)
4. Complete order
5. Verify order appears in order history

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/route.ts       # Authentication endpoints
│   │   ├── products/route.ts                 # Product CRUD
│   │   ├── products/[id]/route.ts            # Individual product
│   │   ├── cart/route.ts                     # Cart operations
│   │   ├── cart/[id]/route.ts                # Cart item updates
│   │   ├── orders/route.ts                   # Order creation & listing
│   │   ├── orders/[id]/route.ts              # Order details
│   │   ├── upload/route.ts                   # Image uploads
│   │   └── coupons/validate/route.ts         # Coupon validation
│   └── ...pages
├── lib/
│   ├── auth.ts                               # NextAuth configuration
│   ├── supabase.ts                           # Supabase client
│   ├── cloudinary.ts                         # Cloudinary utilities
│   └── store.js                              # Zustand cart store
├── types/
│   └── index.ts                              # TypeScript interfaces
└── middleware.ts                             # Route protection

DATABASE_SCHEMA.sql                           # Database schema
.env.example                                  # Environment template
tsconfig.json                                 # TypeScript config
```

## Key Features Implemented

### ✅ Authentication
- Email/password registration and login
- Google OAuth integration
- Facebook OAuth integration
- Session management with NextAuth.js
- Protected routes with middleware

### ✅ Database Integration
- Supabase PostgreSQL database
- User authentication and profiles
- Product management with categories
- Shopping cart persistence
- Order management and history
- Coupon/discount system

### ✅ Admin Dashboard
- Admin-only product management (CRUD)
- Image upload with Cloudinary
- Order status management
- Inventory tracking
- Coupon management

### ✅ Shopping Features
- Product browsing and filtering
- Shopping cart with database sync
- Checkout with address management
- Order creation and tracking
- Coupon code validation

### ✅ Image Management
- Cloudinary integration
- Drag-and-drop upload
- Image optimization
- Thumbnail generation

## Troubleshooting

### "Cannot find module" errors
```bash
npm install
```

### Supabase connection issues
- Verify environment variables are set correctly
- Check Supabase project is active
- Ensure API keys have correct permissions

### OAuth redirect errors
- Verify redirect URIs match exactly in provider dashboards
- Check `NEXTAUTH_URL` is set correctly
- Clear browser cookies and try again

### Image upload failures
- Verify Cloudinary credentials are correct
- Check file size doesn't exceed limits (default 100MB)
- Ensure MIME type is supported

## Next Steps

1. **Customize branding**: Update colors, fonts, and company info
2. **Add payment processing**: Integrate Stripe, Razorpay, or similar
3. **Set up email notifications**: Configure SendGrid or similar
4. **Add inventory management**: Track stock levels and auto-alerts
5. **Implement order tracking**: Add SMS/email order status updates
6. **Deploy to production**: Use Vercel, Netlify, or other hosting

## Security Checklist

- [ ] All environment variables are set in production
- [ ] Supabase RLS policies are configured correctly
- [ ] Admin credentials are stored securely
- [ ] SSL/HTTPS is enabled in production
- [ ] API rate limiting is configured
- [ ] CORS is properly configured
- [ ] Input validation is enforced on all endpoints
- [ ] Sensitive data is never logged

## Support

For issues or questions:
1. Check Supabase documentation: https://supabase.com/docs
2. Check NextAuth documentation: https://next-auth.js.org
3. Check Cloudinary documentation: https://cloudinary.com/documentation
