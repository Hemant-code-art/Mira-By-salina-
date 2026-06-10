# QUICK START GUIDE - MIRA by Salina

## 🚀 Start Using Your Website NOW!

### Step 1: Open Your Website
1. Navigate to your project folder: `c:\Users\hmtck\OneDrive\Desktop\mira`
2. Right-click on `index.html`
3. Select "Open with" → Choose your browser (Chrome recommended)

Or simply drag `index.html` into your browser!

---

## 🛍️ Test the Website

### Try These Actions:

**1. Browse Products**
   - Click "Explore Collection" or "Shop" in navigation
   - See all 12 beautiful handmade Kurthi products
   - Click on any product to view details

**2. Add Items to Cart**
   - Click any product image
   - A modal pops up with details
   - Select a size from dropdown
   - Adjust quantity with +/- buttons
   - Click "Add to Cart"
   - Notice cart count updates in top right!

**3. View Shopping Cart**
   - Click the shopping bag icon (with number)
   - See all items you added
   - Change quantities
   - Remove items with trash icon
   - Total price updates automatically

**4. Complete a Purchase**
   - Click "Proceed to Checkout"
   - Fill in shipping address
   - Select payment method
   - Review order summary
   - Click "Complete Purchase"
   - See confirmation message!

**5. Add to Wishlist**
   - Click heart icon on any product
   - Item is saved (works even after closing browser!)
   - You can add multiple items

**6. Explore Other Pages**
   - Click "About" to see company story, team, and contact form
   - Click "Home" to go back to homepage
   - Try newsletter subscription with any email

---

## ✨ Design Highlights

### Colors Used
- 🎀 **Primary Pink**: #d946a6 (buttons, highlights)
- 💗 **Secondary Pink**: #ec4899 (accents)
- 🌹 **Light Pink**: #f472b6 (gradients)
- 🌿 **Dark Green**: #1a3a3a (footer, accents)
- ✨ **Gold**: in logo and decorative elements

### Modern Features
✅ Smooth gradient backgrounds
✅ Glass-morphism effects
✅ Animated blob shapes
✅ Hover animations on all buttons
✅ Smooth transitions everywhere
✅ Mobile responsive design

---

## 🎯 All Pages Overview

| Page | URL | Purpose |
|------|-----|---------|
| **Home** | index.html | Hero section, featured products, newsletter |
| **Shop** | products.html | All products with filters and sorting |
| **Cart** | cart.html | View and manage shopping cart |
| **Checkout** | checkout.html | Complete purchase with shipping & payment |
| **About** | about.html | Brand story, team, contact form |

---

## 💡 Customization Ideas

### Easy Changes You Can Make:

**1. Update Your Contact Info**
- Open `about.html` in text editor
- Find "Kathmandu, Nepal" → Change to your city
- Find "+977-1-XXXX-XXXX" → Add your phone
- Find "info@mirabysalina.com" → Add your email

**2. Add Your Real Logo**
- Save your logo image as `logo.svg` or `logo.png`
- Replace the current logo.svg file
- Adjust size in CSS if needed

**3. Add Real Product Photos**
- Replace emoji (👗, 💎, etc.) with image URLs
- In `script.js`, change the `image` field to URL:
```javascript
{
    id: 1,
    image: "images/red-kurthi.jpg",  // Instead of "👗"
    // ... rest of product info
}
```

**4. Change Product Details**
- Open `script.js`
- Find the `products` array
- Edit names, prices, descriptions
- Add or remove products as needed

**5. Update Business Hours**
- Open `about.html`
- Find "Business Hours" section
- Update the times

---

## 🔍 Key Features Explained

### Shopping Cart
- **Auto-saves** to your browser (LocalStorage)
- Works even if you close the browser
- Click shopping bag to view
- Add/remove items anytime

### Product Filters
- Filter by size (XS, S, M, L, XL)
- Filter by color
- Filter by price range
- Sort by newest, price, or name
- "Reset Filters" button to clear all

### Checkout
- Multi-step process (visual progress indicator)
- Shipping address form
- Payment method selection
- Order confirmation with order number
- Cart clears after purchase

### Mobile Responsive
- Hamburger menu on mobile
- Touch-friendly buttons
- Stacked layout on small screens
- All features work on phone/tablet

---

## 🎁 Products Included

Your website comes with 12 beautiful sample products:

1. **Elegant Red Kurthi** - $89.99 (was $119.99) ⭐ Sale
2. **Azure Blue Collection** - $95.99 (was $129.99)
3. **Forest Green Treasure** - $79.99 (was $99.99)
4. **Royal Purple Essence** - $99.99 (was $139.99)
5. **Golden Elegance** - $109.99 (was $149.99)
6. **Crimson Dream** - $85.99 (was $115.99)
7. **Sapphire Elegance** - $92.99 (was $124.99)
8. **Emerald Grace** - $88.99 (was $118.99)
9. **Amethyst Splendor** - $96.99 (was $129.99)
10. **Sunset Gold** - $104.99 (was $144.99)
11. **Rose Pink Classic** - $84.99 (was $114.99) ⭐ New
12. **Midnight Blue** - $91.99 (was $121.99)

All sizes available: XS, S, M, L, XL

---

## 📝 Testing Checklist

Test these to ensure everything works:

- [ ] Home page loads correctly
- [ ] Click product image → Modal opens
- [ ] Select size → Dropdown works
- [ ] Change quantity → +/- buttons work
- [ ] Add to cart → Item appears in cart
- [ ] Cart count updates → Number shows correctly
- [ ] Click cart icon → Cart page shows items
- [ ] Change quantity in cart → Price updates
- [ ] Remove item → Removed from cart
- [ ] Go to checkout → Form appears
- [ ] Fill form → All fields work
- [ ] Complete purchase → Confirmation message
- [ ] Cart clears → After purchase
- [ ] Wishlist works → Heart icon saves items
- [ ] Newsletter subscribes → Button works
- [ ] Mobile menu works → Hamburger opens
- [ ] All pages load → Navigation works

---

## 🆘 Troubleshooting

**Issue**: Images not showing
- **Solution**: Emojis are used for now. To add real images, update product URLs in `script.js`

**Issue**: Styles look different
- **Solution**: Make sure all files are in the same folder
- Clear browser cache (Ctrl+Shift+Delete)

**Issue**: Cart data lost
- **Solution**: It's stored in browser storage. Different browsers have separate storage
- Clear site data to reset

**Issue**: Contact form not sending
- **Solution**: This is a frontend-only demo. For real emails, you need a backend

---

## 📱 Mobile Testing

Test on your phone:
1. Open a terminal in your project folder
2. Run: `python -m http.server 8000` (Python 3)
3. Or: `npx http-server` (if Node.js installed)
4. Visit: `http://localhost:8000` on your phone

Or simply open the HTML file directly on your phone!

---

## 🚀 Next Steps for Production

When ready to go live:

1. **Get a domain name** (mirabysalina.com)
2. **Get web hosting** (Netlify, Vercel, or traditional hosting)
3. **Add real product photos** (replace emojis)
4. **Set up payment processing** (Stripe, PayPal, Razorpay)
5. **Add backend server** (for order storage)
6. **Set up email notifications** (for orders)
7. **Add SSL certificate** (HTTPS)
8. **Deploy your website** (upload to hosting)

---

## 💬 Support & Help

For more complex features, you can:
- Add third-party payment gateways
- Connect to a database
- Set up email notifications
- Add inventory management
- Create user accounts
- Track orders

---

## 🎉 You're All Set!

Your e-commerce website is ready to showcase your beautiful handmade Nepali Kurthi collection!

**Enjoy your new website! 💗**

---

*Built with ❤️ for MIRA by Salina*
*Authentic Handmade Nepali Kurthi with Modern Elegance*
