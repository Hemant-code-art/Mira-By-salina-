# MIRA by Salina - E-Commerce Website

Welcome to your beautiful handmade Nepali Kurthi e-commerce website! 🎉

## 📁 Project Structure

```
mira/
├── index.html          # Home page with hero section and featured products
├── products.html       # Shopping page with filters and all products
├── cart.html          # Shopping cart page
├── checkout.html      # Checkout/payment page
├── about.html         # About us and contact page
├── styles.css         # Complete styling with modern, girly design
├── script.js          # All functionality and interactivity
├── logo.svg           # Your brand logo
└── README.md          # This file
```

## 🎨 Design Features

✨ **Advanced & Futuristic UI**
- Modern gradient effects and glass-morphism design
- Smooth animations and transitions
- Responsive design that works on all devices
- Beautiful color scheme with pink, purple, and gold accents

💗 **Girly & Elegant Design**
- Soft, feminine color palette
- Elegant typography with serif fonts
- Heart icons and decorative elements
- Premium feel with shadows and depth

## 🚀 Fully Functional Features

### 1. **Home Page (index.html)**
   - Hero section with call-to-action button
   - Featured products showcase
   - Why choose us section
   - Newsletter subscription
   - Social media links

### 2. **Products Page (products.html)**
   - Display all 12 handmade Kurthi products
   - Filter by size, color, and price
   - Sort by newest, price, and name
   - Quick view modal for each product
   - Add to cart and wishlist functionality

### 3. **Shopping Cart (cart.html)**
   - View all cart items
   - Adjust quantities
   - Remove items
   - Automatic price calculation
   - Free shipping for orders
   - Proceed to checkout button

### 4. **Checkout Page (checkout.html)**
   - Shipping address form
   - Multiple payment methods
   - Order summary
   - Credit card validation
   - Complete purchase functionality

### 5. **About & Contact (about.html)**
   - Brand story
   - Mission and values
   - Team members
   - Contact form
   - Contact information

## 💻 How to Use

### Getting Started
1. Open `index.html` in your web browser
2. Browse the website and explore all pages
3. Click on products to see details
4. Add items to your cart
5. Proceed through checkout

### Key Interactions

**Add to Cart:**
1. Click on any product image or "View Details"
2. Select size from dropdown
3. Adjust quantity if needed
4. Click "Add to Cart"

**Shopping Cart:**
1. Click the shopping bag icon in navigation
2. View all items in cart
3. Adjust quantities with +/- buttons
4. Remove items with trash icon
5. Total price updates automatically

**Checkout:**
1. Click "Proceed to Checkout"
2. Fill in shipping address
3. Select payment method
4. Review order summary
5. Complete purchase

**Wishlist:**
1. Click heart icon on any product
2. Items are saved locally
3. View anytime from any page

## 📱 Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (fully responsive)

## 🎯 Product Catalog

The website comes with 12 beautiful handmade Nepali Kurthi products:
- Red, Blue, Green, Purple, Gold, and Pink colors
- Various designs with traditional embroidery
- Price range: $79.99 - $109.99
- All sizes: XS, S, M, L, XL

## 💾 Data Storage

The website uses **LocalStorage** to save:
- **Shopping Cart** - persists across page refreshes
- **Wishlist** - save favorite items
- **Orders** - order history on your device

No backend server required - everything works locally!

## 🛠️ Customization Tips

### Change Colors
Edit the CSS variables at the top of `styles.css`:
```css
:root {
    --primary-color: #d946a6;      /* Main pink color */
    --secondary-color: #ec4899;    /* Secondary pink */
    --accent-color: #f472b6;       /* Light pink */
    --dark-green: #1a3a3a;         /* Dark green */
    --light-bg: #fff5fa;           /* Light background */
}
```

### Add More Products
Edit the `products` array in `script.js`:
```javascript
{
    id: 13,
    name: "Your Kurthi Name",
    price: 89.99,
    originalPrice: 119.99,
    description: "Description here",
    image: "👗",  // Use emoji
    colors: ["Color"],
    sizes: ["XS", "S", "M", "L", "XL"]
}
```

### Update Contact Information
Edit footer and contact page with your actual details:
- Email address
- Phone number
- Business address
- Social media links

### Change Logo
Replace `logo.svg` with your own logo file (or PNG)

## 📊 Features Included

✅ Responsive Design (Mobile, Tablet, Desktop)
✅ Product Filtering & Sorting
✅ Shopping Cart Management
✅ Checkout Process
✅ Wishlist Functionality
✅ Newsletter Subscription
✅ Contact Form
✅ Order History
✅ Smooth Animations
✅ Modern UI Components

## 🔐 Security Note

This is a front-end only website. For real e-commerce:
1. Set up a payment gateway (Stripe, PayPal)
2. Create a backend server (Node.js, Python, etc.)
3. Implement SSL/HTTPS
4. Add database for order management

## 📸 Product Images

Currently using emojis as placeholders. To add real images:
1. Replace emoji in products array with image URLs
2. Update modal and cart displays accordingly
3. Store images in an `images/` folder

## 🎉 Ready to Launch!

Your website is fully functional and ready to showcase your beautiful Nepali Kurthi collection! 

**Next Steps:**
1. Customize with your actual product photos
2. Update contact information
3. Add real payment processing
4. Deploy to a web host

---

**Built with ❤️ for MIRA by Salina**
*Authentic Handmade Nepali Kurthi with Modern Elegance*
