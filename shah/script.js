// Hero Slider Auto-Rotation
let currentSlide = 0;
const slides = document.querySelectorAll('.hero-slide');
const totalSlides = slides.length;

function showSlide(index) {
    // Remove active class from all slides
    slides.forEach(slide => slide.classList.remove('active'));
    
    // Add active class to current slide
    slides[index].classList.add('active');
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
}

// Auto-rotate every 5 seconds
setInterval(nextSlide, 5000);

// Shopping Cart Functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Add to Cart Function
function addToCart(event) {
    const button = event.target.closest('.add-to-cart-btn');
    if (!button) return;
    
    const card = button.closest('.full-product-card') || button.closest('.product-card');
    if (!card) return;
    
    // Get product name - try full-product-name first, then product-name
    let nameElement = card.querySelector('.full-product-name');
    if (!nameElement) {
        nameElement = card.querySelector('.product-name');
    }
    const name = nameElement ? nameElement.textContent.trim() : 'Unknown Product';
    
    // Get product price - try full-product-price first, then product-price
    let priceElement = card.querySelector('.full-product-price');
    if (!priceElement) {
        priceElement = card.querySelector('.product-price');
    }
    const price = priceElement ? priceElement.textContent.trim() : 'N/A';
    
    // Create product object
    const product = {
        id: Date.now(),
        name: name,
        price: price,
        quantity: 1
    };
    
    // Check if product already exists in cart
    const existingProduct = cart.find(item => item.name === product.name);
    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push(product);
    }
    
    // Save cart to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Show notification
    showNotification(`${name} added to cart!`);
    
    // Update cart count
    updateCartCount();
}

// Show Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Trigger animation
    setTimeout(() => notification.classList.add('show'), 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Update Cart Count in Navbar
function updateCartCount() {
    let cartCount = document.querySelector('.cart-count');
    const cartLink = document.querySelector('a[href="#cart"]');
    
    if (!cartLink) return;
    
    if (!cartCount) {
        cartCount = document.createElement('span');
        cartCount.className = 'cart-count';
        cartLink.appendChild(cartCount);
    }
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (totalItems > 0) {
        cartCount.textContent = totalItems;
        cartCount.style.display = 'flex';
    } else {
        cartCount.style.display = 'none';
    }
}

// Add event listeners to all "Add to Cart" buttons
document.addEventListener('DOMContentLoaded', function() {
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', addToCart);
    });
    
    // Initialize cart count
    updateCartCount();
    
    // Add cart icon click handler
    const cartLinks = document.querySelectorAll('a[href="#cart"]');
    cartLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            showCart();
        });
    });
    
    // jQuery: Add hover effects to product cards
    $('.full-product-card').hover(
        function() {
            $(this).find('.full-product-image').fadeIn(300);
        },
        function() {
            $(this).find('.full-product-image').fadeOut(200);
        }
    );
});

// Show Cart Modal
function showCart() {
    let modal = document.getElementById('cartModal');
    
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'cartModal';
        modal.className = 'cart-modal';
        document.body.appendChild(modal);
    }
    
    let cartHTML = '<div class="cart-content"><div class="cart-header"><h2>Shopping Cart</h2><button class="close-cart">&times;</button></div>';
    
    if (cart.length === 0) {
        cartHTML += '<p class="empty-cart">Your cart is empty</p>';
    } else {
        cartHTML += '<div class="cart-items">';
        cart.forEach((item, index) => {
            cartHTML += `
                <div class="cart-item">
                    <div class="item-info">
                        <h3>${item.name}</h3>
                        <p>${item.price}</p>
                    </div>
                    <div class="item-quantity">
                        <button class="qty-btn" onclick="updateQuantity(${index}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${index}, 1)">+</button>
                    </div>
                    <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
                </div>
            `;
        });
        cartHTML += '</div><button class="checkout-btn" onclick="proceedToCheckout()">PROCEED TO CHECKOUT</button>';
    }
    
    cartHTML += '</div>';
    modal.innerHTML = cartHTML;
    modal.style.display = 'flex';
    
    document.querySelector('.close-cart').addEventListener('click', closeCart);
    modal.addEventListener('click', function(e) {
        if (e.target === modal) closeCart();
    });
}

// Close Cart Modal
function closeCart() {
    const modal = document.getElementById('cartModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Update Quantity
function updateQuantity(index, change) {
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showCart();
}

// Remove from Cart
function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showCart();
}

// Proceed to Checkout
function proceedToCheckout() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    alert(`Thank you for shopping! 🎉\n\nYour order contains ${totalItems} item(s).\n\nProceeding to checkout...`);
    // Here you can redirect to a checkout page or payment gateway
    // window.location.href = '/checkout.html';
}
