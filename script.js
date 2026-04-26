/**
 * BudgetBite - Food Delivery Platform
 * Version: 1.0.0
 * Production-ready JavaScript
 */

// ============================================
// Data Store
// ============================================

const AppData = {
    restaurants: [
        {
            id: 1,
            name: "Spice Garden",
            cuisine: "North Indian, Biryani, Mughlai",
            rating: 4.5,
            deliveryTime: "25-30 min",
            priceRange: "₹150 for two",
            offer: "40% OFF up to ₹100",
            image: "🍛",
            category: "biryani",
            budget: true,
            freeDelivery: true,
            menu: [
                { id: 101, name: "Veg Biryani", price: 149, originalPrice: 199, desc: "Aromatic basmati rice with mixed vegetables", image: "🍚", veg: true, rating: 4.3, category: "Biryani" },
                { id: 102, name: "Chicken Biryani", price: 199, originalPrice: 299, desc: "Tender chicken with fragrant spices", image: "🍗", veg: false, rating: 4.6, category: "Biryani" },
                { id: 103, name: "Paneer Butter Masala", price: 179, originalPrice: 229, desc: "Creamy tomato gravy with cottage cheese", image: "🧀", veg: true, rating: 4.4, category: "Main Course" },
                { id: 104, name: "Butter Naan", price: 45, desc: "Soft buttery flatbread", image: "🫓", veg: true, rating: 4.5, category: "Breads" },
                { id: 105, name: "Gulab Jamun", price: 79, desc: "Sweet milk dumplings in sugar syrup", image: "🍩", veg: true, rating: 4.7, category: "Desserts" }
            ]
        },
        {
            id: 2,
            name: "Pizza Paradise",
            cuisine: "Pizza, Italian, Fast Food",
            rating: 4.3,
            deliveryTime: "20-25 min",
            priceRange: "₹200 for two",
            offer: "Buy 1 Get 1 Free",
            image: "🍕",
            category: "pizza",
            budget: true,
            freeDelivery: false,
            menu: [
                { id: 201, name: "Margherita Pizza", price: 149, originalPrice: 199, desc: "Classic cheese and tomato", image: "🍕", veg: true, rating: 4.2, category: "Pizza" },
                { id: 202, name: "Pepperoni Pizza", price: 249, originalPrice: 349, desc: "Loaded with spicy pepperoni", image: "🍕", veg: false, rating: 4.5, category: "Pizza" },
                { id: 203, name: "Veggie Supreme", price: 199, originalPrice: 279, desc: "Garden fresh vegetables medley", image: "🍕", veg: true, rating: 4.3, category: "Pizza" },
                { id: 204, name: "Garlic Bread", price: 89, desc: "Crispy bread with garlic butter", image: "🥖", veg: true, rating: 4.4, category: "Sides" },
                { id: 205, name: "Chocolate Lava Cake", price: 129, desc: "Warm chocolate cake with molten center", image: "🍫", veg: true, rating: 4.8, category: "Desserts" }
            ]
        },
        {
            id: 3,
            name: "Burger Barn",
            cuisine: "Burgers, American, Fast Food",
            rating: 4.4,
            deliveryTime: "15-20 min",
            priceRange: "₹150 for two",
            offer: "Free Fries on orders above ₹199",
            image: "🍔",
            category: "burger",
            budget: true,
            freeDelivery: true,
            menu: [
                { id: 301, name: "Classic Veg Burger", price: 79, originalPrice: 99, desc: "Crispy patty with fresh veggies", image: "🍔", veg: true, rating: 4.1, category: "Burgers" },
                { id: 302, name: "Chicken Zinger", price: 129, originalPrice: 169, desc: "Spicy chicken with mayo", image: "🍔", veg: false, rating: 4.5, category: "Burgers" },
                { id: 303, name: "Double Cheese Burger", price: 149, originalPrice: 199, desc: "Double patty, double cheese", image: "🍔", veg: true, rating: 4.3, category: "Burgers" },
                { id: 304, name: "French Fries", price: 69, desc: "Crispy golden fries", image: "🍟", veg: true, rating: 4.2, category: "Sides" },
                { id: 305, name: "Cold Coffee", price: 89, desc: "Creamy iced coffee", image: "☕", veg: true, rating: 4.4, category: "Beverages" }
            ]
        },
        {
            id: 4,
            name: "Dragon Wok",
            cuisine: "Chinese, Asian, Noodles",
            rating: 4.2,
            deliveryTime: "30-35 min",
            priceRange: "₹180 for two",
            offer: "20% OFF on first order",
            image: "🥡",
            category: "chinese",
            budget: true,
            freeDelivery: false,
            menu: [
                { id: 401, name: "Veg Hakka Noodles", price: 129, originalPrice: 159, desc: "Stir-fried noodles with vegetables", image: "🍜", veg: true, rating: 4.2, category: "Noodles" },
                { id: 402, name: "Chicken Manchurian", price: 189, originalPrice: 249, desc: "Crispy chicken in tangy sauce", image: "🍗", veg: false, rating: 4.4, category: "Main Course" },
                { id: 403, name: "Veg Fried Rice", price: 119, originalPrice: 149, desc: "Wok-tossed rice with veggies", image: "🍚", veg: true, rating: 4.1, category: "Rice" },
                { id: 404, name: "Spring Rolls", price: 99, desc: "Crispy rolls with vegetable filling", image: "🥟", veg: true, rating: 4.3, category: "Starters" },
                { id: 405, name: "Honey Chilli Potato", price: 139, desc: "Sweet and spicy potato strips", image: "🥔", veg: true, rating: 4.5, category: "Starters" }
            ]
        },
        {
            id: 5,
            name: "Dosa Corner",
            cuisine: "South Indian, Dosa, Idli",
            rating: 4.6,
            deliveryTime: "20-25 min",
            priceRange: "₹100 for two",
            offer: "Flat ₹50 OFF",
            image: "🥘",
            category: "south-indian",
            budget: true,
            freeDelivery: true,
            menu: [
                { id: 501, name: "Masala Dosa", price: 69, originalPrice: 89, desc: "Crispy dosa with potato filling", image: "🥘", veg: true, rating: 4.5, category: "Dosa" },
                { id: 502, name: "Idli Sambar", price: 49, originalPrice: 69, desc: "Soft idlis with sambar & chutney", image: "🍚", veg: true, rating: 4.4, category: "Breakfast" },
                { id: 503, name: "Mysore Masala Dosa", price: 89, originalPrice: 119, desc: "Spicy dosa with red chutney", image: "🥘", veg: true, rating: 4.6, category: "Dosa" },
                { id: 504, name: "Filter Coffee", price: 39, desc: "Authentic South Indian coffee", image: "☕", veg: true, rating: 4.7, category: "Beverages" },
                { id: 505, name: "Medu Vada", price: 59, desc: "Crispy lentil fritters", image: "🍩", veg: true, rating: 4.3, category: "Snacks" }
            ]
        },
        {
            id: 6,
            name: "Sweet Treats",
            cuisine: "Desserts, Ice Cream, Cakes",
            rating: 4.7,
            deliveryTime: "25-30 min",
            priceRange: "₹120 for two",
            offer: "Free delivery on all orders",
            image: "🍰",
            category: "desserts",
            budget: false,
            freeDelivery: true,
            menu: [
                { id: 601, name: "Chocolate Brownie", price: 89, originalPrice: 119, desc: "Rich chocolate brownie with nuts", image: "🍫", veg: true, rating: 4.6, category: "Brownies" },
                { id: 602, name: "Vanilla Ice Cream", price: 79, desc: "Classic vanilla scoop", image: "🍨", veg: true, rating: 4.4, category: "Ice Cream" },
                { id: 603, name: "Red Velvet Cake", price: 149, originalPrice: 199, desc: "Slice of red velvet with cream cheese", image: "🍰", veg: true, rating: 4.8, category: "Cakes" },
                { id: 604, name: "Mango Shake", price: 99, desc: "Fresh mango milkshake", image: "🥭", veg: true, rating: 4.5, category: "Shakes" },
                { id: 605, name: "Cheesecake", price: 169, desc: "New York style cheesecake", image: "🧁", veg: true, rating: 4.7, category: "Cakes" }
            ]
        },
        {
            id: 7,
            name: "Salad Studio",
            cuisine: "Healthy, Salads, Bowls",
            rating: 4.4,
            deliveryTime: "20-25 min",
            priceRange: "₹180 for two",
            offer: "15% OFF on orders above ₹300",
            image: "🥗",
            category: "healthy",
            budget: false,
            freeDelivery: false,
            menu: [
                { id: 701, name: "Caesar Salad", price: 159, originalPrice: 199, desc: "Romaine lettuce with caesar dressing", image: "🥗", veg: true, rating: 4.3, category: "Salads" },
                { id: 702, name: "Grilled Chicken Bowl", price: 229, originalPrice: 299, desc: "Protein-packed healthy bowl", image: "🍗", veg: false, rating: 4.5, category: "Bowls" },
                { id: 703, name: "Quinoa Salad", price: 189, desc: "Superfood quinoa with veggies", image: "🥗", veg: true, rating: 4.4, category: "Salads" },
                { id: 704, name: "Fresh Fruit Bowl", price: 129, desc: "Seasonal fresh fruits", image: "🍇", veg: true, rating: 4.6, category: "Bowls" },
                { id: 705, name: "Green Smoothie", price: 109, desc: "Spinach, banana & apple blend", image: "🥤", veg: true, rating: 4.2, category: "Beverages" }
            ]
        },
        {
            id: 8,
            name: "Student Kitchen",
            cuisine: "Budget Meals, Combo, Quick Bites",
            rating: 4.3,
            deliveryTime: "15-20 min",
            priceRange: "₹80 for two",
            offer: "Student Special: 40% OFF",
            image: "🎓",
            category: "budget",
            budget: true,
            freeDelivery: true,
            menu: [
                { id: 801, name: "Rice & Dal Combo", price: 59, originalPrice: 99, desc: "Steamed rice with yellow dal", image: "🍚", veg: true, rating: 4.2, category: "Combos" },
                { id: 802, name: "Paratha Meal", price: 69, originalPrice: 99, desc: "2 parathas with curd & pickle", image: "🫓", veg: true, rating: 4.3, category: "Combos" },
                { id: 803, name: "Egg Bhurji Rice", price: 79, originalPrice: 119, desc: "Spicy scrambled eggs with rice", image: "🥚", veg: false, rating: 4.4, category: "Rice" },
                { id: 804, name: "Maggi Bowl", price: 49, desc: "Classic Maggi noodles", image: "🍜", veg: true, rating: 4.1, category: "Quick Bites" },
                { id: 805, name: "Bread Omelette", price: 59, desc: "Fluffy omelette with toast", image: "🍳", veg: false, rating: 4.2, category: "Breakfast" }
            ]
        }
    ],
    
    promoCodes: {
        'STUDENT40': { discount: 40, type: 'percent', minOrder: 99, message: 'Student discount applied!' },
        'WELCOME100': { discount: 100, type: 'flat', minOrder: 199, message: 'Welcome discount applied!' },
        'FLAT50': { discount: 50, type: 'flat', minOrder: 149, message: '₹50 discount applied!' },
        'SAVE20': { discount: 20, type: 'percent', minOrder: 199, message: '20% discount applied!' }
    },
    
    deliveryCharges: {
        free: 0,
        standard: 25,
        far: 40
    }
};

// ============================================
// State Management
// ============================================

const State = {
    cart: [],
    wishlist: [],
    currentRestaurant: null,
    activeFilters: {
        category: 'all',
        veg: 'all',
        sort: 'relevance',
        price: 'all',
        offers: false
    },
    appliedPromo: null,
    theme: localStorage.getItem('theme') || 'light',
    user: null
};

// ============================================
// Utility Functions
// ============================================

const Utils = {
    // Format currency
    formatCurrency(amount) {
        return `₹${amount.toLocaleString('en-IN')}`;
    },
    
    // Generate unique ID
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    },
    
    // Debounce function
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },
    
    // Save to localStorage
    saveToStorage(key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
        } catch (e) {
            console.warn('LocalStorage not available');
        }
    },
    
    // Load from localStorage
    loadFromStorage(key) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : null;
        } catch (e) {
            return null;
        }
    },
    
    // Scroll to element
    scrollTo(elementId) {
        const element = document.getElementById(elementId);
        if (element) {
            const headerOffset = 80;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    }
};

// ============================================
// DOM Elements
// ============================================

const DOM = {
    // Loader
    loader: document.getElementById('loader'),
    
    // Header
    header: document.getElementById('header'),
    searchInput: document.getElementById('searchInput'),
    searchResults: document.getElementById('searchResults'),
    themeToggle: document.getElementById('themeToggle'),
    cartBtn: document.getElementById('cartBtn'),
    cartBadge: document.getElementById('cartBadge'),
    wishlistBtn: document.getElementById('wishlistBtn'),
    wishlistBadge: document.getElementById('wishlistBadge'),
    loginBtn: document.getElementById('loginBtn'),
    
    // Mobile
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    mobileMenu: document.getElementById('mobileMenu'),
    mobileMenuClose: document.getElementById('mobileMenuClose'),
    mobileSearchInput: document.getElementById('mobileSearchInput'),
    mobileCartBadge: document.getElementById('mobileCartBadge'),
    mobileWishlistBadge: document.getElementById('mobileWishlistBadge'),
    mobileCartBtn: document.getElementById('mobileCartBtn'),
    mobileWishlistBtn: document.getElementById('mobileWishlistBtn'),
    mobileLoginBtn: document.getElementById('mobileLoginBtn'),
    
    // Promo
    promoSlider: document.getElementById('promoSlider'),
    promoDots: document.getElementById('promoDots'),
    
    // Content
    budgetContent: document.getElementById('budgetContent'),
    restaurantsGrid: document.getElementById('restaurantsGrid'),
    
    // Cart
    cartSidebar: document.getElementById('cartSidebar'),
    cartClose: document.getElementById('cartClose'),
    cartContent: document.getElementById('cartContent'),
    cartItems: document.getElementById('cartItems'),
    cartEmpty: document.getElementById('cartEmpty'),
    cartFooter: document.getElementById('cartFooter'),
    cartSubtotal: document.getElementById('cartSubtotal'),
    cartDelivery: document.getElementById('cartDelivery'),
    cartDiscount: document.getElementById('cartDiscount'),
    discountRow: document.getElementById('discountRow'),
    cartTotal: document.getElementById('cartTotal'),
    promoInput: document.getElementById('promoInput'),
    applyPromo: document.getElementById('applyPromo'),
    promoMessage: document.getElementById('promoMessage'),
    checkoutBtn: document.getElementById('checkoutBtn'),
    cartBrowseBtn: document.getElementById('cartBrowseBtn'),
    
    // Wishlist
    wishlistSidebar: document.getElementById('wishlistSidebar'),
    wishlistClose: document.getElementById('wishlistClose'),
    wishlistItems: document.getElementById('wishlistItems'),
    wishlistEmpty: document.getElementById('wishlistEmpty'),
    
    // Modals
    menuModal: document.getElementById('menuModal'),
    menuModalClose: document.getElementById('menuModalClose'),
    menuHeader: document.getElementById('menuHeader'),
    menuItems: document.getElementById('menuItems'),
    
    checkoutModal: document.getElementById('checkoutModal'),
    checkoutModalClose: document.getElementById('checkoutModalClose'),
    checkoutForm: document.getElementById('checkoutForm'),
    
    confirmationModal: document.getElementById('confirmationModal'),
    confirmationClose: document.getElementById('confirmationClose'),
    orderId: document.getElementById('orderId'),
    confirmDeliveryTime: document.getElementById('confirmDeliveryTime'),
    
    loginModal: document.getElementById('loginModal'),
    loginModalClose: document.getElementById('loginModalClose'),
    
    // Overlay
    overlay: document.getElementById('overlay'),
    
    // Toast
    toastContainer: document.getElementById('toastContainer')
};

// ============================================
// Toast Notifications
// ============================================

const Toast = {
    show(title, message, type = 'success') {
        const icons = {
            success: '✅',
            error: '❌',
            info: 'ℹ️'
        };
        
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <span class="toast-icon">${icons[type]}</span>
            <div class="toast-content">
                <div class="toast-title">${title}</div>
                <div class="toast-message">${message}</div>
            </div>
            <button class="toast-close">&times;</button>
        `;
        
        DOM.toastContainer.appendChild(toast);
        
        // Close button
        toast.querySelector('.toast-close').addEventListener('click', () => {
            this.remove(toast);
        });
        
        // Auto remove after 4 seconds
        setTimeout(() => {
            this.remove(toast);
        }, 4000);
    },
    
    remove(toast) {
        toast.classList.add('removing');
        setTimeout(() => {
            toast.remove();
        }, 300);
    }
};

// ============================================
// Theme Management
// ============================================

const Theme = {
    init() {
        document.documentElement.setAttribute('data-theme', State.theme);
    },
    
    toggle() {
        State.theme = State.theme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', State.theme);
        Utils.saveToStorage('theme', State.theme);
    }
};

// ============================================
// Promo Slider
// ============================================

const PromoSlider = {
    currentSlide: 0,
    slides: null,
    interval: null,
    
    init() {
        this.slides = DOM.promoSlider.querySelectorAll('.promo-slide');
        this.createDots();
        this.startAutoPlay();
    },
    
    createDots() {
        this.slides.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.className = `promo-dot ${index === 0 ? 'active' : ''}`;
            dot.addEventListener('click', () => this.goToSlide(index));
            DOM.promoDots.appendChild(dot);
        });
    },
    
    goToSlide(index) {
        this.slides[this.currentSlide].classList.remove('active');
        DOM.promoDots.children[this.currentSlide].classList.remove('active');
        
        this.currentSlide = index;
        
        this.slides[this.currentSlide].classList.add('active');
        DOM.promoDots.children[this.currentSlide].classList.add('active');
    },
    
    nextSlide() {
        const next = (this.currentSlide + 1) % this.slides.length;
        this.goToSlide(next);
    },
    
    startAutoPlay() {
        this.interval = setInterval(() => this.nextSlide(), 4000);
    },
    
    stopAutoPlay() {
        clearInterval(this.interval);
    }
};

// ============================================
// Search Functionality
// ============================================

const Search = {
    init() {
        const debouncedSearch = Utils.debounce(this.performSearch.bind(this), 300);
        
        DOM.searchInput?.addEventListener('input', (e) => {
            debouncedSearch(e.target.value);
        });
        
        DOM.mobileSearchInput?.addEventListener('input', (e) => {
            debouncedSearch(e.target.value);
        });
        
        // Close search results on click outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.nav-search')) {
                DOM.searchResults.classList.remove('active');
            }
        });
    },
    
    performSearch(query) {
        if (!query.trim()) {
            DOM.searchResults.classList.remove('active');
            return;
        }
        
        const results = [];
        const lowerQuery = query.toLowerCase();
        
        // Search restaurants
        AppData.restaurants.forEach(restaurant => {
            if (restaurant.name.toLowerCase().includes(lowerQuery) ||
                restaurant.cuisine.toLowerCase().includes(lowerQuery)) {
                results.push({
                    type: 'restaurant',
                    id: restaurant.id,
                    name: restaurant.name,
                    subtitle: restaurant.cuisine,
                    icon: restaurant.image
                });
            }
            
            // Search menu items
            restaurant.menu.forEach(item => {
                if (item.name.toLowerCase().includes(lowerQuery)) {
                    results.push({
                        type: 'item',
                        restaurantId: restaurant.id,
                        id: item.id,
                        name: item.name,
                        subtitle: `from ${restaurant.name} - ${Utils.formatCurrency(item.price)}`,
                        icon: item.image
                    });
                }
            });
        });
        
        this.renderResults(results.slice(0, 8));
    },
    
    renderResults(results) {
        if (results.length === 0) {
            DOM.searchResults.innerHTML = '<div class="search-result-item"><p>No results found</p></div>';
        } else {
            DOM.searchResults.innerHTML = results.map(result => `
                <div class="search-result-item" data-type="${result.type}" data-id="${result.id}" data-restaurant="${result.restaurantId || result.id}">
                    <div class="result-icon">${result.icon}</div>
                    <div class="result-info">
                        <h4>${result.name}</h4>
                        <span>${result.subtitle}</span>
                    </div>
                </div>
            `).join('');
            
            // Add click handlers
            DOM.searchResults.querySelectorAll('.search-result-item').forEach(item => {
                item.addEventListener('click', () => {
                    const restaurantId = parseInt(item.dataset.restaurant);
                    const restaurant = AppData.restaurants.find(r => r.id === restaurantId);
                    if (restaurant) {
                        MenuModal.open(restaurant);
                        DOM.searchResults.classList.remove('active');
                        DOM.searchInput.value = '';
                    }
                });
            });
        }
        
        DOM.searchResults.classList.add('active');
    }
};

// ============================================
// Categories
// ============================================

const Categories = {
    init() {
        document.querySelectorAll('.category-card').forEach(card => {
            card.addEventListener('click', () => {
                // Update active state
                document.querySelectorAll('.category-card').forEach(c => c.classList.remove('active'));
                card.classList.add('active');
                
                // Update filter
                State.activeFilters.category = card.dataset.category;
                Restaurants.render();
                
                // Scroll to restaurants
                Utils.scrollTo('restaurants');
            });
        });
    }
};

// ============================================
// Filters
// ============================================

const Filters = {
    init() {
        // Veg/Non-veg filters
        document.querySelectorAll('.filter-btn[data-filter]').forEach(btn => {
            btn.addEventListener('click', () => {
                const group = btn.parentElement;
                group.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const filter = btn.dataset.filter;
                if (filter === 'offers') {
                    State.activeFilters.offers = !State.activeFilters.offers;
                    btn.classList.toggle('active', State.activeFilters.offers);
                } else if (['all', 'veg', 'non-veg'].includes(filter)) {
                    State.activeFilters.veg = filter;
                }
                
                Restaurants.render();
            });
        });
        
        // Sort filter
        document.getElementById('sortFilter')?.addEventListener('change', (e) => {
            State.activeFilters.sort = e.target.value;
            Restaurants.render();
        });
        
        // Price filter
        document.getElementById('priceFilter')?.addEventListener('change', (e) => {
            State.activeFilters.price = e.target.value;
            Restaurants.render();
        });
    }
};

// ============================================
// Budget Meals
// ============================================

const BudgetMeals = {
    init() {
        this.render('under99');
        
        document.querySelectorAll('.budget-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                document.querySelectorAll('.budget-tab').forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                this.render(tab.dataset.tab);
            });
        });
    },
    
    render(tab) {
        let items = [];
        
        AppData.restaurants.forEach(restaurant => {
            restaurant.menu.forEach(item => {
                item.restaurantName = restaurant.name;
                item.restaurantId = restaurant.id;
                
                if (tab === 'under99' && item.price < 100) {
                    items.push(item);
                } else if (tab === 'combos' && item.category === 'Combos') {
                    items.push(item);
                } else if (tab === 'free-delivery' && restaurant.freeDelivery) {
                    items.push(item);
                }
            });
        });
        
        // Sort by price
        items.sort((a, b) => a.price - b.price);
        items = items.slice(0, 8);
        
        DOM.budgetContent.innerHTML = items.map(item => this.createFoodCard(item)).join('');
        
        // Add event listeners
        this.attachEventListeners();
    },
    
    createFoodCard(item) {
        const inCart = State.cart.find(c => c.id === item.id);
        const inWishlist = State.wishlist.includes(item.id);
        const discount = item.originalPrice ? Math.round((1 - item.price / item.originalPrice) * 100) : 0;
        
        return `
            <div class="food-card" data-id="${item.id}" data-restaurant="${item.restaurantId}">
                <div class="food-card-image">
                    ${item.image}
                    ${discount > 0 ? `<span class="food-badge">${discount}% OFF</span>` : ''}
                    <button class="wishlist-btn-card ${inWishlist ? 'active' : ''}" data-id="${item.id}" aria-label="Add to wishlist">
                        ❤️
                    </button>
                </div>
                <div class="food-card-content">
                    <div class="food-card-header">
                        <div>
                            <h3 class="food-name">
                                <span class="${item.veg ? 'veg-icon' : 'non-veg-icon'}"></span>
                                ${item.name}
                            </h3>
                            <p class="food-restaurant">${item.restaurantName}</p>
                        </div>
                        <div class="food-rating">⭐ ${item.rating}</div>
                    </div>
                    <div class="food-card-footer">
                        <div class="food-price">
                            <span class="price-current">${Utils.formatCurrency(item.price)}</span>
                            ${item.originalPrice ? `<span class="price-original">${Utils.formatCurrency(item.originalPrice)}</span>` : ''}
                        </div>
                        ${inCart ? `
                            <div class="quantity-controls">
                                <button class="qty-btn minus" data-id="${item.id}">−</button>
                                <span class="qty-value">${inCart.quantity}</span>
                                <button class="qty-btn plus" data-id="${item.id}">+</button>
                            </div>
                        ` : `
                            <button class="add-to-cart-btn" data-id="${item.id}" data-restaurant="${item.restaurantId}">Add</button>
                        `}
                    </div>
                </div>
            </div>
        `;
    },
    
    attachEventListeners() {
        // Add to cart
        DOM.budgetContent.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const itemId = parseInt(btn.dataset.id);
                const restaurantId = parseInt(btn.dataset.restaurant);
                Cart.addItem(itemId, restaurantId);
            });
        });
        
        // Quantity controls
        DOM.budgetContent.querySelectorAll('.qty-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const itemId = parseInt(btn.dataset.id);
                if (btn.classList.contains('plus')) {
                    Cart.updateQuantity(itemId, 1);
                } else {
                    Cart.updateQuantity(itemId, -1);
                }
            });
        });
        
        // Wishlist
        DOM.budgetContent.querySelectorAll('.wishlist-btn-card').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const itemId = parseInt(btn.dataset.id);
                Wishlist.toggle(itemId);
            });
        });
    }
};

// ============================================
// Restaurants
// ============================================

const Restaurants = {
    init() {
        this.render();
    },
    
    render() {
        let restaurants = [...AppData.restaurants];
        
        // Apply category filter
        if (State.activeFilters.category !== 'all') {
            restaurants = restaurants.filter(r => 
                r.category === State.activeFilters.category || 
                (State.activeFilters.category === 'budget' && r.budget)
            );
        }
        
        // Apply offers filter
        if (State.activeFilters.offers) {
            restaurants = restaurants.filter(r => r.offer);
        }
        
        // Apply sorting
        switch (State.activeFilters.sort) {
            case 'rating':
                restaurants.sort((a, b) => b.rating - a.rating);
                break;
            case 'delivery':
                restaurants.sort((a, b) => parseInt(a.deliveryTime) - parseInt(b.deliveryTime));
                break;
        }
        
        DOM.restaurantsGrid.innerHTML = restaurants.map(restaurant => `
            <div class="restaurant-card" data-id="${restaurant.id}">
                <div class="restaurant-image">
                    ${restaurant.image}
                    ${restaurant.offer ? `<div class="restaurant-offer-tag">🏷️ ${restaurant.offer}</div>` : ''}
                </div>
                <div class="restaurant-content">
                    <div class="restaurant-header">
                        <h3 class="restaurant-name">${restaurant.name}</h3>
                        <div class="restaurant-rating">⭐ ${restaurant.rating}</div>
                    </div>
                    <p class="restaurant-cuisine">${restaurant.cuisine}</p>
                    <div class="restaurant-meta">
                        <span>🕐 ${restaurant.deliveryTime}</span>
                        <span>💰 ${restaurant.priceRange}</span>
                    </div>
                    ${restaurant.budget ? '<span class="budget-tag">💰 Budget Friendly</span>' : ''}
                    ${restaurant.freeDelivery ? '<span class="budget-tag">🚴 Free Delivery</span>' : ''}
                </div>
            </div>
        `).join('');
        
        // Add click handlers
        DOM.restaurantsGrid.querySelectorAll('.restaurant-card').forEach(card => {
            card.addEventListener('click', () => {
                const id = parseInt(card.dataset.id);
                const restaurant = AppData.restaurants.find(r => r.id === id);
                MenuModal.open(restaurant);
            });
        });
    }
};

// ============================================
// Menu Modal
// ============================================

const MenuModal = {
    open(restaurant) {
        State.currentRestaurant = restaurant;
        
        // Render header
        DOM.menuHeader.innerHTML = `
            <div class="menu-header-image">${restaurant.image}</div>
            <div class="menu-header-info">
                <h2>${restaurant.name}</h2>
                <p>${restaurant.cuisine}</p>
                <p>⭐ ${restaurant.rating} • 🕐 ${restaurant.deliveryTime} • ${restaurant.priceRange}</p>
                ${restaurant.offer ? `<p class="budget-tag">🏷️ ${restaurant.offer}</p>` : ''}
            </div>
        `;
        
        // Group menu by category
        const categories = {};
        restaurant.menu.forEach(item => {
            if (!categories[item.category]) {
                categories[item.category] = [];
            }
            categories[item.category].push(item);
        });
        
        // Render menu
        DOM.menuItems.innerHTML = Object.entries(categories).map(([category, items]) => `
            <div class="menu-category">
                <h3>${category}</h3>
                ${items.map(item => this.createMenuItem(item, restaurant.id)).join('')}
            </div>
        `).join('');
        
        this.attachEventListeners();
        
        DOM.menuModal.classList.add('active');
        document.body.classList.add('no-scroll');
    },
    
    close() {
        DOM.menuModal.classList.remove('active');
        document.body.classList.remove('no-scroll');
        State.currentRestaurant = null;
    },
    
    createMenuItem(item, restaurantId) {
        const inCart = State.cart.find(c => c.id === item.id);
        
        // Filter by veg/non-veg
        if (State.activeFilters.veg === 'veg' && !item.veg) return '';
        if (State.activeFilters.veg === 'non-veg' && item.veg) return '';
        
        return `
            <div class="menu-item" data-id="${item.id}">
                <div class="menu-item-image">${item.image}</div>
                <div class="menu-item-info">
                    <h4 class="menu-item-name">
                        <span class="${item.veg ? 'veg-icon' : 'non-veg-icon'}"></span>
                        ${item.name}
                        ${item.rating ? `<span class="food-rating" style="font-size: 0.75rem; padding: 2px 6px;">⭐ ${item.rating}</span>` : ''}
                    </h4>
                    <p class="menu-item-desc">${item.desc || ''}</p>
                    <div class="menu-item-footer">
                        <div class="food-price">
                            <span class="menu-item-price">${Utils.formatCurrency(item.price)}</span>
                            ${item.originalPrice ? `<span class="price-original">${Utils.formatCurrency(item.originalPrice)}</span>` : ''}
                        </div>
                        ${inCart ? `
                            <div class="quantity-controls">
                                <button class="qty-btn minus" data-id="${item.id}">−</button>
                                <span class="qty-value">${inCart.quantity}</span>
                                <button class="qty-btn plus" data-id="${item.id}">+</button>
                            </div>
                        ` : `
                            <button class="add-to-cart-btn" data-id="${item.id}" data-restaurant="${restaurantId}">Add</button>
                        `}
                    </div>
                </div>
            </div>
        `;
    },
    
    attachEventListeners() {
        // Add to cart
        DOM.menuItems.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const itemId = parseInt(btn.dataset.id);
                const restaurantId = parseInt(btn.dataset.restaurant);
                Cart.addItem(itemId, restaurantId);
                // Re-render menu to show quantity controls
                this.open(State.currentRestaurant);
            });
        });
        
        // Quantity controls
        DOM.menuItems.querySelectorAll('.qty-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const itemId = parseInt(btn.dataset.id);
                if (btn.classList.contains('plus')) {
                    Cart.updateQuantity(itemId, 1);
                } else {
                    Cart.updateQuantity(itemId, -1);
                }
                // Re-render menu
                this.open(State.currentRestaurant);
            });
        });
    }
};

// ============================================
// Cart
// ============================================

const Cart = {
    init() {
        // Load cart from storage
        const savedCart = Utils.loadFromStorage('cart');
        if (savedCart) {
            State.cart = savedCart;
            this.updateBadge();
        }
    },
    
    addItem(itemId, restaurantId) {
        const restaurant = AppData.restaurants.find(r => r.id === restaurantId);
        const item = restaurant.menu.find(m => m.id === itemId);
        
        const existingItem = State.cart.find(c => c.id === itemId);
        
        if (existingItem) {
            existingItem.quantity++;
        } else {
            State.cart.push({
                id: item.id,
                name: item.name,
                price: item.price,
                image: item.image,
                restaurantId: restaurantId,
                restaurantName: restaurant.name,
                veg: item.veg,
                quantity: 1
            });
        }
        
        this.save();
        this.updateBadge();
        this.render();
        BudgetMeals.render(document.querySelector('.budget-tab.active')?.dataset.tab || 'under99');
        
        Toast.show('Added to Cart', `${item.name} added to your cart`, 'success');
    },
    
    removeItem(itemId) {
        State.cart = State.cart.filter(c => c.id !== itemId);
        this.save();
        this.updateBadge();
        this.render();
        BudgetMeals.render(document.querySelector('.budget-tab.active')?.dataset.tab || 'under99');
    },
    
    updateQuantity(itemId, change) {
        const item = State.cart.find(c => c.id === itemId);
        if (item) {
            item.quantity += change;
            if (item.quantity <= 0) {
                this.removeItem(itemId);
            } else {
                this.save();
                this.render();
                BudgetMeals.render(document.querySelector('.budget-tab.active')?.dataset.tab || 'under99');
            }
        }
    },
    
    getSubtotal() {
        return State.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    },
    
    getDeliveryCharge() {
        const subtotal = this.getSubtotal();
        if (subtotal === 0) return 0;
        if (subtotal >= 199) return AppData.deliveryCharges.free;
        return AppData.deliveryCharges.standard;
    },
    
    getDiscount() {
        if (!State.appliedPromo) return 0;
        
        const subtotal = this.getSubtotal();
        const promo = AppData.promoCodes[State.appliedPromo];
        
        if (subtotal < promo.minOrder) {
            State.appliedPromo = null;
            return 0;
        }
        
        if (promo.type === 'percent') {
            return Math.round(subtotal * promo.discount / 100);
        }
        return promo.discount;
    },
    
    getTotal() {
        return this.getSubtotal() + this.getDeliveryCharge() - this.getDiscount();
    },
    
    applyPromoCode(code) {
        const upperCode = code.toUpperCase();
        const promo = AppData.promoCodes[upperCode];
        
        if (!promo) {
            DOM.promoMessage.textContent = 'Invalid promo code';
            DOM.promoMessage.className = 'promo-message error';
            return false;
        }
        
        const subtotal = this.getSubtotal();
        if (subtotal < promo.minOrder) {
            DOM.promoMessage.textContent = `Minimum order of ${Utils.formatCurrency(promo.minOrder)} required`;
            DOM.promoMessage.className = 'promo-message error';
            return false;
        }
        
        State.appliedPromo = upperCode;
        DOM.promoMessage.textContent = promo.message;
        DOM.promoMessage.className = 'promo-message success';
        this.render();
        return true;
    },
    
    save() {
        Utils.saveToStorage('cart', State.cart);
    },
    
    updateBadge() {
        const count = State.cart.reduce((total, item) => total + item.quantity, 0);
        DOM.cartBadge.textContent = count;
        DOM.mobileCartBadge.textContent = count;
    },
    
    render() {
        if (State.cart.length === 0) {
            DOM.cartItems.innerHTML = '';
            DOM.cartEmpty.style.display = 'block';
            DOM.cartFooter.style.display = 'none';
            return;
        }
        
        DOM.cartEmpty.style.display = 'none';
        DOM.cartFooter.style.display = 'block';
        
        DOM.cartItems.innerHTML = State.cart.map(item => `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-image">${item.image}</div>
                <div class="cart-item-info">
                    <h4 class="cart-item-name">
                        <span class="${item.veg ? 'veg-icon' : 'non-veg-icon'}"></span>
                        ${item.name}
                    </h4>
                    <p class="cart-item-price">${Utils.formatCurrency(item.price)}</p>
                    <div class="cart-item-controls">
                        <div class="cart-qty-controls">
                            <button class="cart-qty-btn minus" data-id="${item.id}">−</button>
                            <span class="cart-qty-value">${item.quantity}</span>
                            <button class="cart-qty-btn plus" data-id="${item.id}">+</button>
                        </div>
                        <button class="cart-remove-btn" data-id="${item.id}">Remove</button>
                    </div>
                </div>
            </div>
        `).join('');
        
        // Update totals
        const subtotal = this.getSubtotal();
        const delivery = this.getDeliveryCharge();
        const discount = this.getDiscount();
        const total = this.getTotal();
        
        DOM.cartSubtotal.textContent = Utils.formatCurrency(subtotal);
        DOM.cartDelivery.textContent = delivery === 0 ? 'FREE' : Utils.formatCurrency(delivery);
        
        if (discount > 0) {
            DOM.discountRow.style.display = 'flex';
            DOM.cartDiscount.textContent = `-${Utils.formatCurrency(discount)}`;
        } else {
            DOM.discountRow.style.display = 'none';
        }
        
        DOM.cartTotal.textContent = Utils.formatCurrency(total);
        
        // Attach event listeners
        DOM.cartItems.querySelectorAll('.cart-qty-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const itemId = parseInt(btn.dataset.id);
                if (btn.classList.contains('plus')) {
                    this.updateQuantity(itemId, 1);
                } else {
                    this.updateQuantity(itemId, -1);
                }
            });
        });
        
        DOM.cartItems.querySelectorAll('.cart-remove-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const itemId = parseInt(btn.dataset.id);
                this.removeItem(itemId);
            });
        });
    },
    
    open() {
        this.render();
        DOM.cartSidebar.classList.add('active');
        DOM.overlay.classList.add('active');
        document.body.classList.add('no-scroll');
    },
    
    close() {
        DOM.cartSidebar.classList.remove('active');
        DOM.overlay.classList.remove('active');
        document.body.classList.remove('no-scroll');
    },
    
    clear() {
        State.cart = [];
        State.appliedPromo = null;
        this.save();
        this.updateBadge();
        this.render();
    }
};

// ============================================
// Wishlist
// ============================================

const Wishlist = {
    init() {
        const saved = Utils.loadFromStorage('wishlist');
        if (saved) {
            State.wishlist = saved;
            this.updateBadge();
        }
    },
    
    toggle(itemId) {
        const index = State.wishlist.indexOf(itemId);
        if (index > -1) {
            State.wishlist.splice(index, 1);
            Toast.show('Removed', 'Item removed from favorites', 'info');
        } else {
            State.wishlist.push(itemId);
            Toast.show('Added to Favorites', 'Item saved to your favorites', 'success');
        }
        
        Utils.saveToStorage('wishlist', State.wishlist);
        this.updateBadge();
        this.render();
        BudgetMeals.render(document.querySelector('.budget-tab.active')?.dataset.tab || 'under99');
    },
    
    updateBadge() {
        DOM.wishlistBadge.textContent = State.wishlist.length;
        DOM.mobileWishlistBadge.textContent = State.wishlist.length;
    },
    
    getItemDetails(itemId) {
        for (const restaurant of AppData.restaurants) {
            const item = restaurant.menu.find(m => m.id === itemId);
            if (item) {
                return { ...item, restaurantId: restaurant.id, restaurantName: restaurant.name };
            }
        }
        return null;
    },
    
    render() {
        if (State.wishlist.length === 0) {
            DOM.wishlistItems.innerHTML = '';
            DOM.wishlistEmpty.style.display = 'block';
            return;
        }
        
        DOM.wishlistEmpty.style.display = 'none';
        
        DOM.wishlistItems.innerHTML = State.wishlist.map(itemId => {
            const item = this.getItemDetails(itemId);
            if (!item) return '';
            
            return `
                <div class="wishlist-item" data-id="${item.id}">
                    <div class="wishlist-item-image">${item.image}</div>
                    <div class="wishlist-item-info">
                        <h4 class="wishlist-item-name">${item.name}</h4>
                        <p class="wishlist-item-price">${Utils.formatCurrency(item.price)}</p>
                    </div>
                    <div class="wishlist-item-actions">
                        <button class="wishlist-add-btn" data-id="${item.id}" data-restaurant="${item.restaurantId}">Add to Cart</button>
                        <button class="wishlist-remove-btn" data-id="${item.id}">Remove</button>
                    </div>
                </div>
            `;
        }).join('');
        
        // Event listeners
        DOM.wishlistItems.querySelectorAll('.wishlist-add-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const itemId = parseInt(btn.dataset.id);
                const restaurantId = parseInt(btn.dataset.restaurant);
                Cart.addItem(itemId, restaurantId);
            });
        });
        
        DOM.wishlistItems.querySelectorAll('.wishlist-remove-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const itemId = parseInt(btn.dataset.id);
                this.toggle(itemId);
            });
        });
    },
    
    open() {
        this.render();
        DOM.wishlistSidebar.classList.add('active');
        DOM.overlay.classList.add('active');
        document.body.classList.add('no-scroll');
    },
    
    close() {
        DOM.wishlistSidebar.classList.remove('active');
        DOM.overlay.classList.remove('active');
        document.body.classList.remove('no-scroll');
    }
};

// ============================================
// Checkout
// ============================================

const Checkout = {
    currentStep: 1,
    formData: {},
    
    init() {
        this.initStepNavigation();
        this.initPaymentToggle();
        this.initFormValidation();
        this.initAddressType();
    },
    
    initStepNavigation() {
        document.getElementById('toStep2')?.addEventListener('click', () => {
            if (this.validateStep1()) {
                this.goToStep(2);
            }
        });
        
        document.getElementById('toStep3')?.addEventListener('click', () => {
            this.goToStep(3);
            this.renderOrderSummary();
        });
        
        document.getElementById('backToStep1')?.addEventListener('click', () => {
            this.goToStep(1);
        });
        
        document.getElementById('backToStep2')?.addEventListener('click', () => {
            this.goToStep(2);
        });
        
        DOM.checkoutForm?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.placeOrder();
        });
    },
    
    initPaymentToggle() {
        document.querySelectorAll('input[name="payment"]').forEach(radio => {
            radio.addEventListener('change', () => {
                document.getElementById('upiDetails').style.display = 
                    radio.value === 'upi' ? 'block' : 'none';
                document.getElementById('cardDetails').style.display = 
                    radio.value === 'card' ? 'block' : 'none';
            });
        });
        
        // Card number formatting
        document.getElementById('cardNumber')?.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\s/g, '').replace(/\D/g, '');
            value = value.match(/.{1,4}/g)?.join(' ') || value;
            e.target.value = value;
        });
        
        // Expiry formatting
        document.getElementById('cardExpiry')?.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.slice(0, 2) + '/' + value.slice(2);
            }
            e.target.value = value;
        });
    },
    
    initFormValidation() {
        const fields = ['fullName', 'phone', 'address', 'city', 'pincode'];
        fields.forEach(field => {
            const input = document.getElementById(field);
            input?.addEventListener('blur', () => this.validateField(field));
            input?.addEventListener('input', () => {
                input.classList.remove('error');
                document.getElementById(`${field}Error`).textContent = '';
            });
        });
    },
    
    initAddressType() {
        document.querySelectorAll('.address-type-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.address-type-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.formData.addressType = btn.dataset.type;
            });
        });
    },
    
    validateField(field) {
        const input = document.getElementById(field);
        const errorEl = document.getElementById(`${field}Error`);
        let isValid = true;
        let errorMsg = '';
        
        if (!input.value.trim()) {
            isValid = false;
            errorMsg = 'This field is required';
        } else {
            switch (field) {
                case 'phone':
                    if (!/^\d{10}$/.test(input.value)) {
                        isValid = false;
                        errorMsg = 'Enter a valid 10-digit phone number';
                    }
                    break;
                case 'pincode':
                    if (!/^\d{6}$/.test(input.value)) {
                        isValid = false;
                        errorMsg = 'Enter a valid 6-digit pincode';
                    }
                    break;
            }
        }
        
        if (!isValid) {
            input.classList.add('error');
            errorEl.textContent = errorMsg;
        } else {
            input.classList.remove('error');
            errorEl.textContent = '';
        }
        
        return isValid;
    },
    
    validateStep1() {
        const fields = ['fullName', 'phone', 'address', 'city', 'pincode'];
        let allValid = true;
        
        fields.forEach(field => {
            if (!this.validateField(field)) {
                allValid = false;
            }
        });
        
        if (allValid) {
            this.formData = {
                fullName: document.getElementById('fullName').value,
                phone: document.getElementById('phone').value,
                address: document.getElementById('address').value,
                city: document.getElementById('city').value,
                pincode: document.getElementById('pincode').value,
                landmark: document.getElementById('landmark').value,
                addressType: document.querySelector('.address-type-btn.active')?.dataset.type || 'home'
            };
        }
        
        return allValid;
    },
    
    goToStep(step) {
        this.currentStep = step;
        
        // Update step indicators
        document.querySelectorAll('.step').forEach((s, index) => {
            s.classList.remove('active', 'completed');
            if (index + 1 < step) {
                s.classList.add('completed');
            } else if (index + 1 === step) {
                s.classList.add('active');
            }
        });
        
        // Show correct content
        document.querySelectorAll('.checkout-step-content').forEach(content => {
            content.classList.remove('active');
        });
        document.getElementById(`step${step}`)?.classList.add('active');
    },
    
    renderOrderSummary() {
        const summaryEl = document.getElementById('orderSummaryDetails');
        const items = State.cart.map(item => `
            <div class="order-summary-item">
                <span>${item.name} × ${item.quantity}</span>
                <span>${Utils.formatCurrency(item.price * item.quantity)}</span>
            </div>
        `).join('');
        
        const subtotal = Cart.getSubtotal();
        const delivery = Cart.getDeliveryCharge();
        const discount = Cart.getDiscount();
        const total = Cart.getTotal();
        
        summaryEl.innerHTML = `
            ${items}
            <div class="order-summary-item">
                <span>Subtotal</span>
                <span>${Utils.formatCurrency(subtotal)}</span>
            </div>
            <div class="order-summary-item">
                <span>Delivery</span>
                <span>${delivery === 0 ? 'FREE' : Utils.formatCurrency(delivery)}</span>
            </div>
            ${discount > 0 ? `
                <div class="order-summary-item" style="color: var(--success);">
                    <span>Discount</span>
                    <span>-${Utils.formatCurrency(discount)}</span>
                </div>
            ` : ''}
            <div class="order-summary-item total">
                <span>Total</span>
                <span>${Utils.formatCurrency(total)}</span>
            </div>
            <div style="margin-top: var(--spacing-md); padding-top: var(--spacing-md); border-top: 1px solid var(--border-color);">
                <p><strong>Delivery Address:</strong></p>
                <p>${this.formData.fullName}</p>
                <p>${this.formData.address}</p>
                <p>${this.formData.city} - ${this.formData.pincode}</p>
                <p>📞 ${this.formData.phone}</p>
            </div>
        `;
        
        // Update delivery time
        document.getElementById('estimatedTime').textContent = '25-35 minutes';
    },
    
    placeOrder() {
        // Generate order ID
        const orderId = 'BB' + Math.random().toString(36).substr(2, 8).toUpperCase();
        
        // Close checkout modal
        DOM.checkoutModal.classList.remove('active');
        
        // Show confirmation
        DOM.orderId.textContent = `#${orderId}`;
        DOM.confirmDeliveryTime.textContent = '25-35 minutes';
        DOM.confirmationModal.classList.add('active');
        
        // Clear cart
        Cart.clear();
        Cart.close();
        
        // Reset checkout
        this.currentStep = 1;
        DOM.checkoutForm.reset();
        this.goToStep(1);
        
        Toast.show('Order Placed!', 'Your order has been confirmed', 'success');
    },
    
    open() {
        if (State.cart.length === 0) {
            Toast.show('Cart Empty', 'Add items to your cart first', 'error');
            return;
        }
        
        Cart.close();
        DOM.checkoutModal.classList.add('active');
        document.body.classList.add('no-scroll');
    },
    
    close() {
        DOM.checkoutModal.classList.remove('active');
        document.body.classList.remove('no-scroll');
    }
};

// ============================================
// Login Modal
// ============================================

const LoginModal = {
    init() {
        // Tab switching
        document.querySelectorAll('.auth-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                
                const isLogin = tab.dataset.tab === 'login';
                document.getElementById('loginForm').style.display = isLogin ? 'block' : 'none';
                document.getElementById('signupForm').style.display = isLogin ? 'none' : 'block';
                
                document.getElementById('authTitle').textContent = isLogin ? 'Welcome Back!' : 'Create Account';
                document.getElementById('authSubtitle').textContent = isLogin ? 
                    'Login to access your account' : 'Sign up to get started';
            });
        });
        
        // Form submissions
        document.getElementById('loginForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });
        
        document.getElementById('signupForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSignup();
        });
    },
    
    handleLogin() {
        Toast.show('Login Successful', 'Welcome back!', 'success');
        this.close();
    },
    
    handleSignup() {
        Toast.show('Account Created', 'Welcome to BudgetBite!', 'success');
        this.close();
    },
    
    open() {
        DOM.loginModal.classList.add('active');
        document.body.classList.add('no-scroll');
    },
    
    close() {
        DOM.loginModal.classList.remove('active');
        document.body.classList.remove('no-scroll');
    }
};

// ============================================
// FAQ
// ============================================

const FAQ = {
    init() {
        document.querySelectorAll('.faq-question').forEach(question => {
            question.addEventListener('click', () => {
                const item = question.parentElement;
                const isActive = item.classList.contains('active');
                
                // Close all
                document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
                
                // Toggle current
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        });
    }
};

// ============================================
// Mobile Menu
// ============================================

const MobileMenu = {
    init() {
        DOM.mobileMenuBtn?.addEventListener('click', () => this.open());
        DOM.mobileMenuClose?.addEventListener('click', () => this.close());
        
        DOM.mobileCartBtn?.addEventListener('click', () => {
            this.close();
            Cart.open();
        });
        
        DOM.mobileWishlistBtn?.addEventListener('click', () => {
            this.close();
            Wishlist.open();
        });
        
        DOM.mobileLoginBtn?.addEventListener('click', () => {
            this.close();
            LoginModal.open();
        });
        
        // Close on link click
        DOM.mobileMenu?.querySelectorAll('.mobile-nav a[href^="#"]').forEach(link => {
            link.addEventListener('click', () => this.close());
        });
    },
    
    open() {
        DOM.mobileMenu.classList.add('active');
        document.body.classList.add('no-scroll');
    },
    
    close() {
        DOM.mobileMenu.classList.remove('active');
        document.body.classList.remove('no-scroll');
    }
};

// ============================================
// Event Listeners
// ============================================

function initEventListeners() {
    // Header scroll effect
    window.addEventListener('scroll', () => {
        DOM.header.classList.toggle('scrolled', window.scrollY > 50);
    });
    
    // Theme toggle
    DOM.themeToggle?.addEventListener('click', () => Theme.toggle());
    
    // Cart
    DOM.cartBtn?.addEventListener('click', () => Cart.open());
    DOM.cartClose?.addEventListener('click', () => Cart.close());
    DOM.cartBrowseBtn?.addEventListener('click', () => Cart.close());
    
    // Wishlist
    DOM.wishlistBtn?.addEventListener('click', () => Wishlist.open());
    DOM.wishlistClose?.addEventListener('click', () => Wishlist.close());
    
    // Login
    DOM.loginBtn?.addEventListener('click', () => LoginModal.open());
    DOM.loginModalClose?.addEventListener('click', () => LoginModal.close());
    
    // Menu modal
    DOM.menuModalClose?.addEventListener('click', () => MenuModal.close());
    
    // Checkout
    DOM.checkoutBtn?.addEventListener('click', () => Checkout.open());
    DOM.checkoutModalClose?.addEventListener('click', () => Checkout.close());
    
    // Confirmation
    DOM.confirmationClose?.addEventListener('click', () => {
        DOM.confirmationModal.classList.remove('active');
        document.body.classList.remove('no-scroll');
    });
    
    // Promo code
    DOM.applyPromo?.addEventListener('click', () => {
        const code = DOM.promoInput.value.trim();
        if (code) {
            Cart.applyPromoCode(code);
        }
    });
    
    // Overlay click
    DOM.overlay?.addEventListener('click', () => {
        Cart.close();
        Wishlist.close();
    });
    
    // Modal overlays
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', () => {
            MenuModal.close();
            Checkout.close();
            LoginModal.close();
            DOM.confirmationModal?.classList.remove('active');
            document.body.classList.remove('no-scroll');
        });
    });
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                Utils.scrollTo(href.substring(1));
            }
        });
    });
}

// ============================================
// Initialize App
// ============================================

function init() {
    // Initialize theme
    Theme.init();
    
    // Initialize components
    PromoSlider.init();
    Search.init();
    Categories.init();
    Filters.init();
    BudgetMeals.init();
    Restaurants.init();
    Cart.init();
    Wishlist.init();
    Checkout.init();
    LoginModal.init();
    FAQ.init();
    MobileMenu.init();
    
    // Initialize event listeners
    initEventListeners();
    
    // Hide loader
    setTimeout(() => {
        DOM.loader?.classList.add('hidden');
    }, 1500);
}

// Start the app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Export for debugging
window.BudgetBite = {
    State,
    Cart,
    Wishlist,
    Utils,
    AppData
};
