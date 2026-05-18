# Getting Started - Vastrika Boutique

## 🚀 Setup Instructions

### Step 1: Install Dependencies
```bash
npm install
```

This will install all required packages:
- Next.js 14
- React 18
- Tailwind CSS
- Zustand (state management)

### Step 2: Run Development Server
```bash
npm run dev
```

The application will be available at: **http://localhost:3000**

### Step 3: Explore the Application

#### Home Page (/)
- Hero banner with premium branding
- Category showcase
- Featured product collection
- Testimonials section
- Instagram feed preview
- Newsletter signup

#### Products Page (/products)
- Browse all products
- Filter by category
- Filter by price range
- Search functionality
- Sort by various options (price, rating, discount)
- Responsive grid layout

#### Product Detail Page (/product/[id])
- Full product information
- Color and size selection
- Quantity controls
- Customer reviews and ratings
- Related products
- Delivery and return info

#### Shopping Cart (/cart)
- View all cart items
- Update quantities
- Remove items
- Apply promo codes
- View order summary
- Proceed to checkout

#### Checkout Page (/checkout)
- Shipping information form
- Multiple payment method options
- Order summary
- Order confirmation

#### About Page (/about)
- Brand story
- Team members
- Company values
- Statistics

#### Contact Page (/contact)
- Contact form
- Multiple contact methods
- WhatsApp integration
- FAQ section

## 🛍️ Test Features

### Add Products to Cart
1. Click "Add to Cart" on any product card
2. Select color and size
3. Choose quantity
4. View cart badge in header
5. Open cart from header icon

### Apply Promo Codes
On the checkout page, try these codes:
- **VASTRIKA10** - Get 10% discount
- **WELCOME20** - Get 20% discount

### Mobile Experience
- Open on mobile device or use browser dev tools
- Click hamburger menu to see mobile navigation
- Test sticky header and navigation

### Persistent Cart
- Add items to cart
- Refresh page
- Cart items persist (stored in localStorage)

## 📱 Responsive Breakpoints

- **Mobile**: 320px - 767px
- **Tablet**: 768px - 1023px
- **Desktop**: 1024px and up

## 🎨 Customize Brand

### Change Brand Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  maroon: '#8B2E3E',    // Primary
  peach: '#F5E6D3',     // Light accent
  cream: '#FFFEF9',     // Background
  gold: '#D4AF37',      // Accent
  beige: '#F0EDE5',     // Neutral
}
```

### Change Brand Name
1. Edit `src/components/Header.jsx`
2. Update logo text in the Header component
3. Update `next.config.js` metadata

### Update Product Data
Edit `src/lib/products.js` to:
- Add new products
- Update prices
- Change product images
- Modify categories

## 🔧 Build for Production

```bash
npm run build
npm start
```

The optimized production build will be in `.next/` directory.

## 📦 Deploy to Vercel

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import repository
4. Click Deploy

Vercel automatically detects Next.js and configures deployment.

## 🌐 Alternative Deployments

### Netlify
```bash
npm run build
# Upload .next directory
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install && npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 🐛 Troubleshooting

### Port 3000 Already in Use
```bash
npm run dev -- -p 3001
```

### Clear Cache and Reinstall
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Style Issues
Check that Tailwind CSS is properly configured in `globals.css` and `tailwind.config.js`

## 📚 Project Structure Explained

```
boutique/
├── package.json              # Dependencies & scripts
├── tailwind.config.js        # Tailwind customization
├── postcss.config.js         # CSS processing
├── next.config.js            # Next.js configuration
├── jsconfig.json             # Path aliases
├── .eslintrc.json            # Code quality rules
├── src/
│   ├── app/                  # App router (Next.js 13+)
│   │   ├── layout.jsx        # Root layout wrapper
│   │   ├── page.jsx          # Home page
│   │   ├── globals.css       # Global styles
│   │   ├── products/         # Products listing page
│   │   ├── product/[id]/     # Dynamic product page
│   │   ├── cart/             # Shopping cart page
│   │   ├── checkout/         # Checkout page
│   │   ├── about/            # About page
│   │   └── contact/          # Contact page
│   ├── components/           # Reusable components
│   │   ├── Header.jsx        # Navigation
│   │   ├── Footer.jsx        # Footer
│   │   └── ProductCard.jsx   # Product card
│   └── lib/                  # Utilities & store
│       ├── store.js          # Zustand cart store
│       └── products.js       # Product data
└── public/                   # Static assets
```

## 🎯 Next Steps

1. **Customize Content**
   - Update product images
   - Change brand name and colors
   - Modify product descriptions

2. **Add Features**
   - User authentication
   - Wishlist functionality
   - Product reviews
   - Order tracking

3. **Integrate Services**
   - Payment gateway (Razorpay, Stripe)
   - Email service (SendGrid)
   - SMS notifications
   - Analytics (Google Analytics)

4. **Optimize**
   - Add image optimization
   - Implement SEO
   - Performance optimization
   - Accessibility improvements

## 📞 Support & Resources

- **Next.js Docs**: https://nextjs.org/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Zustand**: https://github.com/pmndrs/zustand
- **React Docs**: https://react.dev

## 💡 Tips

- Use browser DevTools to test responsive design
- Check Console for any errors or warnings
- Use the Zustand DevTools to inspect cart state
- Test all promo codes and discount calculations

## 🎉 You're Ready!

Your Vastrika Boutique e-commerce website is now ready to explore. Start by visiting the homepage and checking out the different pages and features. Happy selling!
