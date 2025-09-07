import { gsap } from 'gsap';
import Swiper from 'swiper';

// Sample food data
const foodItems = [
    {
        id: 1,
        name: "Pizza Margherita",
        price: 12.99,
        image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=800",
        category: "Pizza"
    },
    {
        id: 2,
        name: "Burger Classic",
        price: 9.99,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
        category: "Burgers"
    },
    {
        id: 3,
        name: "Pad Thai",
        price: 11.99,
        image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=800",
        category: "Asiatique"
    },
    {
        id: 4,
        name: "Bowl Buddha",
        price: 13.99,
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800",
        category: "Healthy"
    }
];

// Initialize Swiper
const categorySwiper = new Swiper('.categories-slider', {
    slidesPerView: 'auto',
    spaceBetween: 16,
    freeMode: true,
    grabCursor: true
});

// Cart functionality
let cart = [];
const cartBtn = document.querySelector('.cart-btn');
const cartOverlay = document.querySelector('.cart-overlay');
const cartItemsContainer = document.querySelector('.cart-items');
const cartCount = document.querySelector('.cart-count');

cartBtn.addEventListener('click', () => {
    cartOverlay.classList.toggle('active');
});

// Render food items
const foodGrid = document.querySelector('.food-grid');

function renderFoodItems(items = foodItems) {
    foodGrid.innerHTML = items.map(item => `
        <div class="food-item" data-id="${item.id}">
            <img src="${item.image}" alt="${item.name}" class="food-image">
            <div class="food-details">
                <h3 class="food-name">${item.name}</h3>
                <p class="food-price">${item.price.toFixed(2)} €</p>
            </div>
        </div>
    `).join('');

    // Animate items in
    gsap.from('.food-item', {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1
    });
}

// Filter items by category
document.querySelectorAll('.category-item').forEach(category => {
    category.addEventListener('click', () => {
        const categoryName = category.textContent.split(' ')[1];
        const filteredItems = categoryName === 'Tout' 
            ? foodItems 
            : foodItems.filter(item => item.category === categoryName);
        renderFoodItems(filteredItems);
    });
});

// Add to cart functionality
foodGrid.addEventListener('click', (e) => {
    const foodItem = e.target.closest('.food-item');
    if (!foodItem) return;

    const id = parseInt(foodItem.dataset.id);
    const item = foodItems.find(item => item.id === id);
    
    if (item) {
        cart.push(item);
        updateCart();
        
        // Animate cart button
        gsap.from('.cart-count', {
            scale: 1.5,
            duration: 0.3
        });
    }
});

function updateCart() {
    cartCount.textContent = cart.length;
    
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" width="50">
            <div>
                <h4>${item.name}</h4>
                <p>${item.price.toFixed(2)} €</p>
            </div>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    document.querySelector('.total-amount').textContent = `${total.toFixed(2)} €`;
}

// Initial render
renderFoodItems();

// Add touch feedback
document.querySelectorAll('button, .food-item, .category-item').forEach(element => {
    element.addEventListener('touchstart', function() {
        gsap.to(this, {
            scale: 0.95,
            duration: 0.1
        });
    });

    element.addEventListener('touchend', function() {
        gsap.to(this, {
            scale: 1,
            duration: 0.1
        });
    });
});

// Handle back gesture on mobile
let touchStartX = 0;
cartOverlay.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
});

cartOverlay.addEventListener('touchmove', (e) => {
    const currentX = e.touches[0].clientX;
    const diff = currentX - touchStartX;
    
    if (diff > 0) {
        cartOverlay.style.transform = `translateX(${diff}px)`;
    }
});

cartOverlay.addEventListener('touchend', (e) => {
    const currentX = e.changedTouches[0].clientX;
    const diff = currentX - touchStartX;
    
    if (diff > 100) {
        cartOverlay.classList.remove('active');
    }
    
    cartOverlay.style.transform = '';
});

