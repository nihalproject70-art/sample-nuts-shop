const products = [
    {
        id: 1,
        name: "Premium Almonds (Badam)",
        image: "images/almonds.png",
        weights: [
            { weight: "250g", price: 250 },
            { weight: "500g", price: 450 },
            { weight: "1 kg", price: 850 }
        ]
    },
    {
        id: 2,
        name: "Whole Cashews (Kaju)",
        image: "images/cashews.png",
        weights: [
            { weight: "250g", price: 280 },
            { weight: "500g", price: 500 },
            { weight: "1 kg", price: 950 }
        ]
    },
    {
        id: 3,
        name: "Roasted Pistachios",
        image: "images/pistachios.png",
        weights: [
            { weight: "250g", price: 320 },
            { weight: "500g", price: 600 },
            { weight: "1 kg", price: 1100 }
        ]
    },
    {
        id: 4,
        name: "California Walnuts",
        image: "images/walnuts.png",
        weights: [
            { weight: "250g", price: 350 },
            { weight: "500g", price: 650 },
            { weight: "1 kg", price: 1200 }
        ]
    },
    {
        id: 5,
        name: "Medjool Dates",
        image: "images/dates.png",
        weights: [
            { weight: "250g", price: 180 },
            { weight: "500g", price: 320 },
            { weight: "1 kg", price: 600 }
        ]
    },
    {
        id: 6,
        name: "Golden Raisins",
        image: "images/raisins.png",
        weights: [
            { weight: "250g", price: 140 },
            { weight: "500g", price: 250 },
            { weight: "1 kg", price: 450 }
        ]
    },
    {
        id: 7,
        name: "Mixed Dry Fruits",
        image: "images/mixed-dry-fruits.png",
        weights: [
            { weight: "250g", price: 420 },
            { weight: "500g", price: 800 },
            { weight: "1 kg", price: 1500 }
        ]
    }
];

const phoneNumber = "919943433574";

// Render products
const productGrid = document.getElementById('productGrid');

function renderProducts() {
    if (!productGrid) return;
    
    productGrid.innerHTML = products.map(product => {
        const defaultWeight = product.weights[2]; // 1kg default
        
        return `
            <div class="product-card" data-product-id="${product.id}">
                <div class="product-image-container">
                    <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
                </div>
                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <div class="weight-options">
                        ${product.weights.map((w, i) => `
                            <button class="weight-btn ${i === 2 ? 'active' : ''}" 
                                    onclick="selectWeight(${product.id}, ${i})"
                                    data-price="${w.price}">
                                ${w.weight}
                            </button>
                        `).join('')}
                    </div>
                    <div class="product-price-row">
                        <span class="product-price" id="price-${product.id}">₹${defaultWeight.price}</span>
                        <span class="product-weight-label" id="weight-label-${product.id}">/ ${defaultWeight.weight}</span>
                    </div>
                    <div class="product-actions">
                        <div class="product-actions-row">
                            <a href="#" class="btn btn-outline btn-sm" id="buy-${product.id}" 
                               onclick="orderProduct(${product.id}); return false;">Buy Now</a>
                            <a href="#" class="btn btn-whatsapp btn-sm" id="wa-${product.id}"
                               onclick="orderProduct(${product.id}); return false;">
                                <i class="fab fa-whatsapp"></i> Order
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Select weight option
window.selectWeight = function(productId, weightIndex) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const selected = product.weights[weightIndex];
    
    // Update price display
    document.getElementById(`price-${productId}`).textContent = `₹${selected.price}`;
    document.getElementById(`weight-label-${productId}`).textContent = `/ ${selected.weight}`;
    
    // Update active button
    const card = document.querySelector(`[data-product-id="${productId}"]`);
    card.querySelectorAll('.weight-btn').forEach((btn, i) => {
        btn.classList.toggle('active', i === weightIndex);
    });
    
    // Store selected weight
    card.dataset.selectedWeight = selected.weight;
    card.dataset.selectedPrice = selected.price;
};

// Order product via WhatsApp
window.orderProduct = function(productId) {
    const product = products.find(p => p.id === productId);
    const card = document.querySelector(`[data-product-id="${productId}"]`);
    const weight = card.dataset.selectedWeight || product.weights[2].weight;
    const price = card.dataset.selectedPrice || product.weights[2].price;
    
    const msg = `Hi, I want ${product.name} - ${weight} (₹${price}) from RJ NUTS HOUSE`;
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
};

// Cart functionality
let cartCount = 0;
const cartCountElement = document.querySelector('.cart-count');
const toast = document.getElementById('toast');
let toastTimeout;

window.addToCart = function() {
    cartCount++;
    if (cartCountElement) {
        cartCountElement.textContent = cartCount;
        cartCountElement.style.transform = 'scale(1.5)';
        setTimeout(() => {
            cartCountElement.style.transform = 'scale(1)';
        }, 200);
    }
    showToast();
};

function showToast() {
    if (!toast) return;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Mobile Menu Toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const mobileNav = document.querySelector('.mobile-nav');

if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileNav.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (mobileNav.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    const mobileLinks = mobileNav.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('active');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });
}

// Set current year in footer
const yearElement = document.getElementById('currentYear');
if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
});
