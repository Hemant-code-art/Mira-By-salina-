// ============ PRODUCTS DATABASE ============
const products = [
    {
        id: 1,
        name: "Midnight Onyx Ensemble",
        price: 145.00,
        originalPrice: 180.00,
        description: "Elegant black Kurthi paired with a luxurious cream silk dupatta, featuring intricate golden border work.",
        category: "kurthi",
        image: "kurthi-black-1.jpg",
        badge: "Hot",
        colors: ["Black", "Cream"],
        sizes: ["XS", "S", "M", "L", "XL"]
    },
    {
        id: 2,
        name: "Blossom Pink Delight",
        price: 95.00,
        originalPrice: 120.00,
        description: "Soft rose pink Kurthi with scalloped lace detailing and elegant bell sleeves.",
        category: "kurthi",
        image: "kurthi-pink.jpg",
        badge: "New",
        colors: ["Pink"],
        sizes: ["XS", "S", "M", "L", "XL"]
    },
    {
        id: 3,
        name: "Mint Mist Elegance",
        price: 98.00,
        originalPrice: 125.00,
        description: "Fresh mint green Kurthi with black lace accents and a modern minimalist silhouette.",
        category: "kurthi",
        image: "kurthi-green.jpg",
        colors: ["Green"],
        sizes: ["XS", "S", "M", "L", "XL"]
    },
    {
        id: 4,
        name: "Onyx Profile Classic",
        price: 135.00,
        originalPrice: 170.00,
        description: "Side profile of our signature black Kurthi ensemble, showcasing the delicate fabric texture.",
        category: "kurthi",
        image: "kurthi-black-2.jpg",
        badge: "Premium",
        colors: ["Black"],
        sizes: ["XS", "S", "M", "L", "XL"]
    },
    {
        id: 5,
        name: "Heritage Black Suite",
        price: 150.00,
        originalPrice: 190.00,
        description: "Full heritage look of the black and cream Kurthi, perfect for traditional gatherings.",
        category: "kurthi",
        image: "kurthi-black-3.jpg",
        badge: "Exclusive",
        colors: ["Black"],
        sizes: ["XS", "S", "M", "L", "XL"]
    },
    {
        id: 6,
        name: "Crimson Heritage",
        price: 85.99,
        originalPrice: 115.99,
        description: "Deep crimson Kurthi with traditional Nepali motifs.",
        category: "kurthi",
        image: "product-red.png",
        colors: ["Red"],
        sizes: ["XS", "S", "M", "L", "XL"]
    }
];

// ============ CART MANAGEMENT ============
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function addToCart(productId, measurements, quantity) {
    if (productId) {
        const product = products.find(p => p.id === productId);
        if (!product) return;

        // Since it's customized, we treat each addition as a unique item to preserve specific measurements
        // unless they are identical, but usually better to keep them separate for bespoke orders
        const cartItemId = Date.now() + Math.random().toString(36).substr(2, 9);
        
        cart.push({
            ...product,
            cartItemId: cartItemId,
            measurements: measurements,
            quantity: quantity
        });
    } else {
        // Called from modal without productId
        const selectedProduct = document.querySelector('[data-selected-product]');
        if (selectedProduct) {
            const productId = parseInt(selectedProduct.getAttribute('data-selected-product'));
            const quantity = parseInt(document.getElementById('quantity')?.value) || 1;

            const measurements = {
                length: document.getElementById('m-length')?.value || 'N/A',
                height: document.getElementById('m-height')?.value || 'N/A',
                waist: document.getElementById('m-waist')?.value || 'N/A',
                bust: document.getElementById('m-bust')?.value || 'N/A',
                hip: document.getElementById('m-hip')?.value || 'N/A',
                neck: document.getElementById('m-neck')?.value || 'N/A',
                sleeve: document.getElementById('m-sleeve')?.value || 'N/A'
            };

            // Basic validation
            if (measurements.length === 'N/A' || measurements.waist === 'N/A' || measurements.bust === 'N/A') {
                alert('Please provide at least Length, Waist, and Bust measurements for a perfect fit.');
                return;
            }

            addToCart(productId, measurements, quantity);
        }
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification('Order added with your custom measurements!');
    closeProductModal();
}

function removeFromCart(cartItemId) {
    cart = cart.filter(item => item.cartItemId !== cartItemId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    displayCart();
}

function updateCartQuantity(cartItemId, newQuantity) {
    const cartItem = cart.find(item => item.cartItemId === cartItemId);
    if (cartItem) {
        if (newQuantity <= 0) {
            removeFromCart(cartItemId);
        } else {
            cartItem.quantity = newQuantity;
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartCount();
            displayCart();
        }
    }
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll('.cart-count').forEach(el => {
        el.textContent = totalItems;
    });
}

function clearCart() {
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

// ============ DISPLAY FUNCTIONS ============
function displayProducts(productsToDisplay = products) {
    const grid = document.getElementById('products-grid');
    if (!grid) return;

    grid.innerHTML = '';
    document.getElementById('product-count').textContent = productsToDisplay.length;

    productsToDisplay.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image" onclick="openProductModal(${product.id})">
                <img src="${product.image}" alt="${product.name}">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <div class="product-price">
                        <span class="price">$${product.price.toFixed(2)}</span>
                        ${product.originalPrice ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
                    </div>
                    <div class="product-icons">
                        <button onclick="openProductModal(${product.id})" title="View Details">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button onclick="addToWishlist(${product.id})" title="Add to Wishlist">
                            <i class="fas fa-heart"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

function displayFeaturedProducts() {
    const grid = document.getElementById('featured-products');
    if (!grid) return;

    const featured = products.slice(0, 6);
    grid.innerHTML = '';

    featured.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image" onclick="openProductModal(${product.id})">
                <img src="${product.image}" alt="${product.name}">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <div class="product-price">
                        <span class="price">$${product.price.toFixed(2)}</span>
                        ${product.originalPrice ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
                    </div>
                    <div class="product-icons">
                        <button onclick="openProductModal(${product.id})" title="View Details">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button onclick="addToWishlist(${product.id})" title="Add to Wishlist">
                            <i class="fas fa-heart"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

function displayCart() {
    const cartContainer = document.getElementById('cart-items');
    const emptyCart = document.getElementById('empty-cart');
    const checkoutBtn = document.getElementById('checkout-btn');

    if (!cartContainer) return;

    if (cart.length === 0) {
        cartContainer.innerHTML = '';
        if (emptyCart) emptyCart.style.display = 'block';
        if (checkoutBtn) checkoutBtn.disabled = true;
    } else {
        cartContainer.innerHTML = '';
        if (emptyCart) emptyCart.style.display = 'none';
        if (checkoutBtn) checkoutBtn.disabled = false;

        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            
            // Format measurements for display
            const m = item.measurements;
            const mText = `L: ${m.length}", W: ${m.waist}", B: ${m.bust}", H: ${m.hip}"`;
            
            cartItem.innerHTML = `
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <h3 class="cart-item-name">${item.name}</h3>
                    <div class="cart-item-meta">
                        <span class="custom-fit-tag">Custom Fit</span> | <span class="measurements-summary" title="L:${m.length} H:${m.height} W:${m.waist} B:${m.bust} Hip:${m.hip} N:${m.neck} S:${m.sleeve}">${mText}</span>
                    </div>
                    <div class="cart-item-controls">
                        <div class="quantity-selector">
                            <button class="qty-btn" onclick="updateCartQuantity('${item.cartItemId}', ${item.quantity - 1})">-</button>
                            <input type="number" value="${item.quantity}" readonly>
                            <button class="qty-btn" onclick="updateCartQuantity('${item.cartItemId}', ${item.quantity + 1})">+</button>
                        </div>
                    </div>
                </div>
                <div class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
                <button class="cart-item-remove" onclick="removeFromCart('${item.cartItemId}')" title="Remove">
                    <i class="fas fa-trash"></i>
                </button>
            `;
            cartContainer.appendChild(cartItem);
        });
    }

    calculateCartTotal();
}

function calculateCartTotal() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = cart.length > 0 ? 10 : 0;
    const tax = subtotal * 0.1;
    const total = subtotal + shipping + tax;

    // Update cart page
    const subtotalEl = document.getElementById('subtotal');
    const shippingEl = document.getElementById('shipping');
    const taxEl = document.getElementById('tax');
    const totalEl = document.getElementById('total');

    if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    if (shippingEl) shippingEl.textContent = `$${shipping.toFixed(2)}`;
    if (taxEl) taxEl.textContent = `$${tax.toFixed(2)}`;
    if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;

    // Update checkout page
    const checkoutSubtotal = document.getElementById('checkout-subtotal');
    const checkoutShipping = document.getElementById('checkout-shipping');
    const checkoutTax = document.getElementById('checkout-tax');
    const checkoutTotal = document.getElementById('checkout-total');

    if (checkoutSubtotal) checkoutSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    if (checkoutShipping) checkoutShipping.textContent = `$${shipping.toFixed(2)}`;
    if (checkoutTax) checkoutTax.textContent = `$${tax.toFixed(2)}`;
    if (checkoutTotal) checkoutTotal.textContent = `$${total.toFixed(2)}`;

    return { subtotal, shipping, tax, total };
}

// ============ MODAL FUNCTIONS ============
function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const modal = document.getElementById('product-modal');
    modal.setAttribute('data-selected-product', productId);

    document.getElementById('modal-image').src = '';
    document.getElementById('modal-title').textContent = product.name;
    document.getElementById('modal-price').textContent = `$${product.price.toFixed(2)}`;
    document.getElementById('modal-original-price').textContent = product.originalPrice ? `$${product.originalPrice.toFixed(2)}` : '';
    document.getElementById('modal-description').textContent = product.description;
    
    const modalImgContainer = document.querySelector('.modal-image');
    modalImgContainer.innerHTML = `<img src="${product.image}" alt="${product.name}">`;
    
    document.getElementById('quantity').value = 1;
    
    // Reset custom measurements
    const measurementIds = ['m-length', 'm-height', 'm-waist', 'm-bust', 'm-hip', 'm-neck', 'm-sleeve'];
    measurementIds.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
    });

    modal.classList.add('active');
}

function closeProductModal() {
    const modal = document.getElementById('product-modal');
    modal.classList.remove('active');
}

function addToWishlist(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    
    if (!wishlist.find(p => p.id === productId)) {
        wishlist.push(product);
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
        showNotification('Added to wishlist!');
    } else {
        wishlist = wishlist.filter(p => p.id !== productId);
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
        showNotification('Removed from wishlist');
    }
}

function incrementQty() {
    const qty = document.getElementById('quantity');
    qty.value = parseInt(qty.value) + 1;
}

function decrementQty() {
    const qty = document.getElementById('quantity');
    if (parseInt(qty.value) > 1) {
        qty.value = parseInt(qty.value) - 1;
    }
}

// ============ CHECKOUT FUNCTIONS ============
function proceedToCheckout() {
    if (cart.length === 0) {
        alert('Your cart is empty');
        return;
    }
    window.location.href = 'checkout.html';
}

function completeCheckout(event) {
    event.preventDefault();

    const orderNumber = 'ORDER-' + Date.now();
    const { total } = calculateCartTotal();

    // Save order
    const order = {
        orderNumber: orderNumber,
        items: cart,
        total: total,
        date: new Date().toLocaleDateString(),
        status: 'Processing'
    };

    let orders = JSON.parse(localStorage.getItem('orders')) || [];
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));

    // Show success message
    alert(`Thank you for your purchase! Your order number is: ${orderNumber}\n\nWe'll send a confirmation email shortly.`);

    // Clear cart
    clearCart();

    // Redirect to home
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1500);
}

function displayCheckoutItems() {
    const checkoutItems = document.getElementById('checkout-items');
    if (!checkoutItems) return;

    checkoutItems.innerHTML = '';
    cart.forEach(item => {
        const itemEl = document.createElement('div');
        itemEl.className = 'checkout-item';
        const m = item.measurements;
        itemEl.innerHTML = `
            <div class="checkout-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="checkout-item-details">
                <h4>${item.name}</h4>
                <p>Custom Fit | Qty: ${item.quantity}</p>
                <small style="color: var(--text-dim)">L:${m.length} W:${m.waist} B:${m.bust} H:${m.hip}</small>
            </div>
            <div class="checkout-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
        `;
        checkoutItems.appendChild(itemEl);
    });
}

// ============ FILTERING & SORTING ============
function sortProducts() {
    const sortValue = document.getElementById('sort-by')?.value;
    let sorted = [...products];

    switch(sortValue) {
        case 'price-low':
            sorted.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sorted.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            sorted.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'newest':
        default:
            sorted = [...products];
    }

    displayProducts(sorted);
}

function resetFilters() {
    document.querySelectorAll('.filter-group input[type="checkbox"]').forEach(checkbox => {
        checkbox.checked = false;
    });
    document.getElementById('price-range').value = 500;
    document.getElementById('price-value').textContent = '500';
    displayProducts(products);
}

// ============ UTILITY FUNCTIONS ============
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #d946a6 0%, #ec4899 100%);
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function subscribeNewsletter(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    showNotification('Thanks for subscribing!');
    event.target.reset();
}

function submitContactForm(event) {
    event.preventDefault();
    showNotification('We received your message! We\'ll get back to you soon.');
    event.target.reset();
}

// ============ NAVIGATION ============
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
}

// Close modal when clicking outside
window.addEventListener('click', (event) => {
    const modal = document.getElementById('product-modal');
    if (modal && event.target === modal) {
        closeProductModal();
    }
});

// ============ INITIALIZATION ============
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    
    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Home page
    if (document.getElementById('featured-products')) {
        displayFeaturedProducts();
    }
    
    // Products page
    if (document.getElementById('products-grid') && !document.getElementById('featured-products')) {
        displayProducts();
    }
    
    // Cart page
    if (document.getElementById('cart-items')) {
        displayCart();
    }
    
    // Checkout page
    if (document.getElementById('checkout-items')) {
        displayCheckoutItems();
        calculateCartTotal();
    }

    // Price range slider
    const priceRange = document.getElementById('price-range');
    if (priceRange) {
        priceRange.addEventListener('input', (e) => {
            document.getElementById('price-value').textContent = e.target.value;
        });
    }

    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                opacity: 0;
                transform: translateX(100px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        
        @keyframes slideOut {
            from {
                opacity: 1;
                transform: translateX(0);
            }
            to {
                opacity: 0;
                transform: translateX(100px);
            }
        }

        .product-card {
            animation: fadeInScale 0.6s ease forwards;
            opacity: 0;
        }

        @keyframes fadeInScale {
            from { opacity: 0; transform: scale(0.9) translateY(20px); }
            to { opacity: 1; transform: scale(1) translateY(0); }
        }
    `;
    document.head.appendChild(style);

    // Staggered product animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                entry.target.style.animationDelay = `${index * 0.1}s`;
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.product-card').forEach(card => observer.observe(card));
});

// Handle quantity input validation
document.addEventListener('change', (e) => {
    if (e.target.type === 'number' && e.target.min) {
        const value = parseInt(e.target.value);
        if (value < 1) {
            e.target.value = 1;
        }
    }
});

// ============ MEASUREMENT SYNC ============
function populateAllMeasurementSelects() {
    const sidebarSelects = ['s-length', 's-bust', 's-waist', 's-hip', 's-sleeve'];
    const modalSelects = ['m-length', 'm-height', 'm-waist', 'm-bust', 'm-hip', 'm-neck', 'm-sleeve'];
    
    const allSelects = [...sidebarSelects, ...modalSelects];
    
    allSelects.forEach(id => {
        const select = document.getElementById(id);
        if (select) {
            // Keep the default option
            const defaultOpt = select.querySelector('option[value=""]');
            select.innerHTML = '';
            if (defaultOpt) select.appendChild(defaultOpt);
            
            for (let i = 20; i <= 65; i++) {
                const opt = document.createElement('option');
                opt.value = i;
                opt.textContent = i + '"';
                select.appendChild(opt);
            }
        }
    });
}

function syncMeasurements(type, value) {
    const modalMap = {
        'length': 'm-length',
        'bust': 'm-bust',
        'waist': 'm-waist',
        'hip': 'm-hip',
        'sleeve': 'm-sleeve'
    };
    
    const modalId = modalMap[type];
    if (modalId) {
        const modalInput = document.getElementById(modalId);
        if (modalInput) modalInput.value = value;
    }
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    populateAllMeasurementSelects();
});

// Update sidebar when modal changes
document.addEventListener('input', (e) => {
    const modalToSidebar = {
        'm-length': 's-length',
        'm-bust': 's-bust',
        'm-waist': 's-waist',
        'm-hip': 's-hip',
        'm-sleeve': 's-sleeve'
    };
    
    if (modalToSidebar[e.target.id]) {
        const sidebarSelect = document.getElementById(modalToSidebar[e.target.id]);
        if (sidebarSelect) sidebarSelect.value = Math.round(e.target.value);
    }
});
