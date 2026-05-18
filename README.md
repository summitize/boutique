# Vastrika Boutique - Premium Ethnic Fashion E-commerce

A modern, fully-functional Next.js e-commerce website for a premium ethnic fashion boutique based in Maharashtra, India.

## 🎨 Features

### Core E-commerce Features
- ✨ **Shopping Cart** - Persistent cart with local storage
- 🛍️ **Product Listing** - Grid view with filtering and sorting
- 📋 **Product Details** - Full product information with image gallery
- 🛒 **Shopping Cart** - Add/remove items, update quantities
- 💳 **Checkout** - Complete checkout flow with order summary
- 🏪 **Order Management** - Order confirmation and tracking
- 🔍 **Search & Filter** - Search products, filter by category and price
- 📱 **Mobile Navigation** - Responsive design with mobile menu

### Special Features
- 🎀 **Product Categories** - Cord Sets, Punjabi Dresses, Kurtis, Kids Wear, Festive Collection
- ⭐ **Ratings & Reviews** - Product reviews and ratings
- 🎁 **Promo Codes** - Apply discount codes (VASTRIKA10, WELCOME20)
- 💬 **WhatsApp Integration** - Floating WhatsApp button
- 📧 **Newsletter** - Email subscription form
- 🎉 **Testimonials** - Customer testimonials section
- 📸 **Instagram Feed** - Instagram gallery showcase
- 📍 **Multiple Pages** - Home, Products, Product Detail, Cart, Checkout, About, Contact

### Design Features
- 🎨 **Premium Styling** - Custom color palette (Maroon, Peach, Gold, Cream)
- 📐 **Tailwind CSS** - Utility-first CSS framework
- 🎭 **Elegant Typography** - Playfair Display & Poppins fonts
- ✨ **Smooth Animations** - Fade-in, slide-up, bounce animations
- 📱 **Fully Responsive** - Mobile-first design approach
- 🌙 **Modern UI Components** - Premium cards, buttons, forms

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ or higher
- npm or yarn package manager

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run development server:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.jsx           # Root layout
│   ├── globals.css          # Global styles
│   ├── page.jsx             # Homepage
│   ├── products/
│   │   └── page.jsx         # Products listing
│   ├── product/[id]/
│   │   └── page.jsx         # Product detail
│   ├── cart/
│   │   └── page.jsx         # Shopping cart
│   ├── checkout/
│   │   └── page.jsx         # Checkout page
│   ├── about/
│   │   └── page.jsx         # About us page
│   └── contact/
│       └── page.jsx         # Contact page
├── components/
│   ├── Header.jsx           # Navigation header
│   ├── Footer.jsx           # Footer with social links
│   └── ProductCard.jsx      # Product card component
└── lib/
    ├── store.js             # Zustand cart store
    └── products.js          # Product & category data
```

## 🛍️ Product Data

The platform includes 12+ realistic Indian boutique products with:
- Indian ethnic wear names
- Prices in INR (₹)
- Realistic product images
- Discount percentages
- Customer ratings and reviews
- Multiple sizes and colors
- Stock status and delivery information

## 🎨 Color Palette

- **Primary**: Maroon (#8B2E3E)
- **Accent**: Gold (#D4AF37)
- **Background**: Cream (#FFFEF9)
- **Light**: Peach (#F5E6D3)
- **Neutral**: Beige (#F0EDE5)

## 🔧 Technologies Used

- **Frontend**: React 18
- **Framework**: Next.js 14
- **Styling**: Tailwind CSS 3
- **State Management**: Zustand
- **Persistence**: Browser LocalStorage
- **Fonts**: Google Fonts (Playfair Display, Poppins)

## 📝 Promo Codes

Test the discount functionality with these codes:
- `VASTRIKA10` - 10% discount
- `WELCOME20` - 20% discount

## 📱 Responsive Design

- ✅ Mobile optimized (320px and up)
- ✅ Tablet friendly (768px and up)
- ✅ Desktop optimized (1024px and up)
- ✅ Sticky header with mobile menu
- ✅ Touch-friendly buttons and inputs

## 💳 Payment Methods

Supports multiple payment options:
- 💳 Credit/Debit Cards (Visa, Mastercard, AmEx)
- 📱 UPI (Google Pay, PhonePe, Paytm)
- 🏦 Net Banking (All major banks)
- 💰 Digital Wallets (PayPal, Apple Pay)

## 📞 Support

For questions or support:
- 📧 Email: hello@vastrika.com
- 📱 WhatsApp: +91 98765 43210
- 💬 Instagram: @vastrika.boutique

---

Made with ❤️ for ethnic elegance
