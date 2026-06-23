// ===== DATA =====
const pizzas = [
    {
        id: 1,
        name: "Margherita",
        category: "clasica",
        description: "Salsa de tomate San Marzano, mozzarella fior di latte, albahaca fresca y AOVE",
        price: 14.99,
        image: "http://static.photos/food/640x360/10",
        badge: "⭐ Clásica",
        popular: true,
        ingredients: ["Tomate", "Mozzarella", "Albahaca", "AOVE"]
    },
    {
        id: 2,
        name: "Pepperoni",
        category: "clasica",
        description: "Salsa de tomate, mozzarella, pepperoni picante y orégano fresco",
        price: 16.99,
        image: "http://static.photos/food/640x360/20",
        badge: "🔥 Popular",
        popular: true,
        ingredients: ["Tomate", "Mozzarella", "Pepperoni", "Orégano"]
    },
    {
        id: 3,
        name: "Quattro Formaggi",
        category: "clasica",
        description: "Mozzarella, gorgonzola, parmesano, fontina y un toque de miel",
        price: 18.99,
        image: "http://static.photos/food/640x360/30",
        badge: "",
        popular: false,
        ingredients: ["4 Quesos", "Miel", "Nueces"]
    },
    {
        id: 4,
        name: "Diavola",
        category: "especial",
        description: "Salsa picante calabresa, salami picante, chiles y mozzarella ahumada",
        price: 17.99,
        image: "http://static.photos/food/640x360/40",
        badge: "🌶️ Picante",
        popular: false,
        ingredients: ["Salami", "Chiles", "Mozzarella Ahumada"]
    },
    {
        id: 5,
        name: "Prosciutto e Rucula",
        category: "especial",
        description: "Prosciutto di Parma, rúcula fresca, parmesano y aceite trufado",
        price: 19.99,
        image: "http://static.photos/food/640x360/50",
        badge: "👨‍🍳 Chef",
        popular: true,
        ingredients: ["Prosciutto", "Rúcula", "Parmesano", "Trufa"]
    },
    {
        id: 6,
        name: "Funghi Porcini",
        category: "especial",
        description: "Crema de hongos, porcini salteados, mozzarella y aceite de trufa blanca",
        price: 20.99,
        image: "http://static.photos/food/640x360/55",
        badge: "",
        popular: false,
        ingredients: ["Porcini", "Trufa Blanca", "Crema"]
    },
    {
        id: 7,
        name: "Mediterránea Vegana",
        category: "vegana",
        description: "Pesto de albahaca, vegetales asados, queso vegano y semillas",
        price: 16.99,
        image: "http://static.photos/food/640x360/60",
        badge: "🌱 Vegana",
        popular: false,
        ingredients: ["Pesto", "Vegetales", "Queso Vegano"]
    },
    {
        id: 8,
        name: "Veggie Supreme",
        category: "vegana",
        description: "Tomate cherry, alcachofas, aceitunas kalamata, pimientos y rúcula",
        price: 15.99,
        image: "http://static.photos/food/640x360/65",
        badge: "🌿 Healthy",
        popular: false,
        ingredients: ["Cherry", "Alcachofas", "Aceitunas", "Pimientos"]
    },
    {
        id: 9,
        name: "Nutella e Fragole",
        category: "dulce",
        description: "Base de Nutella, fresas frescas, azúcar glas y menta",
        price: 13.99,
        image: "http://static.photos/food/640x360/70",
        badge: "🍫 Dulce",
        popular: true,
        ingredients: ["Nutella", "Fresas", "Azúcar Glas"]
    },
    {
        id: 10,
        name: "Dolce Caramello",
        category: "dulce",
        description: "Crema de caramelo, manzanas caramelizadas, canela y nueces pecan",
        price: 14.99,
        image: "http://static.photos/food/640x360/75",
        badge: "",
        popular: false,
        ingredients: ["Caramelo", "Manzana", "Canela", "Nueces"]
    },
    {
        id: 11,
        name: "BBQ Chicken",
        category: "especial",
        description: "Salsa BBQ ahumada, pollo a la parrilla, cebolla morada y cilantro",
        price: 18.49,
        image: "http://static.photos/food/640x360/80",
        badge: "",
        popular: false,
        ingredients: ["Pollo", "BBQ", "Cebolla Morada", "Cilantro"]
    },
    {
        id: 12,
        name: "Capricciosa",
        category: "clasica",
        description: "Tomate, mozzarella, jamón, champiñones, alcachofas y aceitunas",
        price: 17.49,
        image: "http://static.photos/food/640x360/85",
        badge: "",
        popular: false,
        ingredients: ["Jamón", "Champiñones", "Alcachofas", "Aceitunas"]
    }
];

// ===== CART STATE =====
let cart = [];

// ===== RENDER PIZZAS =====
function renderPizzas(filter = 'all') {
    const grid = document.getElementById('pizzaGrid');
    const filtered = filter === 'all' ? pizzas : pizzas.filter(p => p.category === filter);
    
    grid.innerHTML = '';
    
    filtered.forEach((pizza, index) => {
        const card = document.createElement('div');
        card.className = `menu-card bg-white rounded-2xl overflow-hidden shadow-sm group cursor-pointer`;
        card.style.animationDelay = `${index * 0.1}s`;
        card.innerHTML = `
            <div class="relative overflow-hidden">
                <img src="${pizza.image}" alt="${pizza.name}" class="w-full h-52 object-cover group-hover:scale-110 transition-transform duration-700">
                <div class="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                ${pizza.badge ? `<span class="absolute top-3 left-3 special-tag bg-pizza-red text-white text-xs font-bold px-4 py-1.5">${pizza.badge}</span>` : ''}
                <button onclick="addToCart(${pizza.id})" class="absolute bottom-3 right-3 bg-pizza-yellow text-pizza-brown w-10 h-10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 shadow-lg hover:bg-white hover:scale-110">
                    <i data-lucide="plus" class="w-5 h-5"></i>
                </button>
            </div>
            <div class="p-5">
                <div class="flex justify-between items-start mb-2">
                    <h3 class="font-display font-bold text-xl text-pizza-brown group-hover:text-pizza-red transition-colors">${pizza.name}</h3>
                    <span class="font-display font-bold text-pizza-red text-lg">$${pizza.price.toFixed(2)}</span>
                </div>
                <p class="text-pizza-brown-light text-sm leading-relaxed mb-3">${pizza.description}</p>
                <div class="flex flex-wrap gap-1.5">
                    ${pizza.ingredients.map(ing => `<span class="text-xs bg-pizza-cream text-pizza-brown-light px-2 py-1 rounded-full">${ing}</span>`).join('')}
                </div>
            </div>
        `;
        grid.appendChild(card);
    });

    // Re-init Lucide icons for new elements
    lucide.createIcons();
}

// ===== FILTER MENU =====
function filterMenu(category) {
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('bg-pizza-red', 'text-white', 'active');
        btn.classList.add('bg-white', 'text-pizza-brown');
    });
    event.target.classList.remove('bg-white', 'text-pizza-brown');
    event.target.classList.add('bg-pizza-red', 'text-white', 'active');

    renderPizzas(category);
}

// ===== CART FUNCTIONS =====
function addToCart(pizzaId) {
    const pizza = pizzas.find(p => p.id === pizzaId);
    if (!pizza) return;

    const existingItem = cart.find(item => item.id === pizzaId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...pizza, quantity: 1 });
    }

    updateCartUI();
    showToast(`${pizza.name} agregada al carrito 🍕`);
}

function removeFromCart(pizzaId) {
    cart = cart.filter(item => item.id !== pizzaId);
    updateCartUI();
}

function changeQuantity(pizzaId, delta) {
    const item = cart.find(i => i.id === pizzaId);
    if (!item) return;
    item.quantity += delta;
    if (item.quantity <= 0) {
        removeFromCart(pizzaId);
        return;
    }
    updateCartUI();
}

function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const cartItemsList = document.getElementById('cartItemsList');
    const emptyCart = document.getElementById('emptyCart');
    const cartFooter = document.getElementById('cartFooter');
    const cartTotal = document.getElementById('cartTotal');

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    // Update badge
    if (totalItems > 0) {
        cartCount.textContent = totalItems;
        cartCount.classList.remove('hidden');
        cartCount.classList.add('cart-badge');
        setTimeout(() => cartCount.classList.remove('cart-badge'), 500);
    } else {
        cartCount.classList.add('hidden');
    }

    // Update cart items list
    if (cart.length > 0) {
        emptyCart.classList.add('hidden');
        cartItemsList.classList.remove('hidden');
        cartFooter.classList.remove('hidden');

        cartItemsList.innerHTML = cart.map(item => `
            <div class="flex items-center gap-4 bg-pizza-cream rounded-xl p-4">
                <img src="${item.image}" alt="${item.name}" class="w-16 h-16 rounded-lg object-cover flex-shrink-0">
                <div class="flex-1 min-w-0">
                    <h4 class="font-semibold text-pizza-brown truncate">${item.name}</h4>
                    <p class="text-pizza-red font-bold">$${(item.price * item.quantity).toFixed(2)}</p>
                </div>
                <div class="flex items-center gap-2">
                    <button onclick="changeQuantity(${item.id}, -1)" class="w-7 h-7 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:border-pizza-red hover:text-pizza-red transition-colors text-sm font-bold">−</button>
                    <span class="w-6 text-center font-semibold text-pizza-brown">${item.quantity}</span>
                    <button onclick="changeQuantity(${item.id}, 1)" class="w-7 h-7 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:border-pizza-red hover:text-pizza-red transition-colors text-sm font-bold">+</button>
                </div>
                <button onclick="removeFromCart(${item.id})" class="text-gray-400 hover:text-pizza-red transition-colors">
                    <i data-lucide="trash-2" class="w-4 h-4"></i>
                </button>
            </div>
        `).join('');

        cartTotal.textContent = `$${totalPrice.toFixed(2)}`;
    } else {
        emptyCart.classList.remove('hidden');
        cartItemsList.classList.add('hidden');
        cartFooter.classList.add('hidden');
    }

    lucide.createIcons();
}

// ===== TOAST NOTIFICATION =====
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    toastMessage.textContent = message;
    
    toast.classList.remove('translate-y-24', 'opacity-0');
    toast.classList.add('translate-y-0', 'opacity-100');
    
    setTimeout(() => {
        toast.classList.add('translate-y-24', 'opacity-0');
        toast.classList.remove('translate-y-0', 'opacity-100');
    }, 3000);
}

// ===== CART SIDEBAR =====
const cartBtn = document.getElementById('cartBtn');
const cartSidebar = document.getElementById('cartSidebar');
const closeCart = document.getElementById('closeCart');
const cartOverlay = document.getElementById('cartOverlay');

function openCart() {
    cartSidebar.classList.remove('translate-x-full');
    cartOverlay.classList.remove('hidden');
    setTimeout(() => cartOverlay.classList.remove('opacity-0'), 10);
    document.body.style.overflow = 'hidden';
}

function closeCartSidebar() {
    cartSidebar.classList.add('translate-x-full');
    cartOverlay.classList.add('opacity-0');
    setTimeout(() => cartOverlay.classList.add('hidden'), 300);
    document.body.style.overflow = '';
}

cartBtn.addEventListener('click', openCart);
closeCart.addEventListener('click', closeCartSidebar);
cartOverlay.addEventListener('click', closeCartSidebar);

// Checkout
document.getElementById('checkoutBtn').addEventListener('click', () => {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    showToast(`¡Pedido confirmado! Total: $${total.toFixed(2)} 🎉`);
    cart = [];
    updateCartUI();
    closeCartSidebar();
});

// ===== MOBILE MENU =====
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Close mobile menu on link click
mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.classList.add('bg-pizza-brown/95', 'nav-blur', 'shadow-lg');
    } else {
        navbar.classList.remove('bg-pizza-brown/95', 'nav-blur', 'shadow-lg');
    }
    
    lastScroll = currentScroll;
});

// ===== PEOPLE SELECTOR =====
document.querySelectorAll('.people-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.people-btn').forEach(b => {
            b.classList.remove('border-pizza-red', 'bg-pizza-red', 'text-white');
            b.classList.add('border-gray-200', 'text-pizza-brown');
        });
        btn.classList.remove('border-gray-200', 'text-pizza-brown');
        btn.classList.add('border-pizza-red', 'bg-pizza-red', 'text-white');
    });
});

// ===== RESERVATION FORM =====
document.getElementById('reservationForm').addEventListener('submit', (e) => {
    e.preventDefault();
    showModal();
});

function showModal() {
    const modal = document.getElementById('successModal');
    const content = document.getElementById('modalContent');
    
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    
    setTimeout(() => {
        content.classList.remove('scale-75', 'opacity-0');
        content.classList.add('scale-100', 'opacity-100');
    }, 50);
}

document.getElementById('closeModal').addEventListener('click', () => {
    const modal = document.getElementById('successModal');
    const content = document.getElementById('modalContent');
    
    content.classList.add('scale-75', 'opacity-0');
    content.classList.remove('scale-100', 'opacity-100');
    
    setTimeout(() => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }, 300);
    
    // Reset form
    document.getElementById('reservationForm').reset();
    document.querySelectorAll('.people-btn').forEach((b, i) => {
        if (i === 1) {
            b.classList.add('border-pizza-red', 'bg-pizza-red', 'text-white');
            b.classList.remove('border-gray-200', 'text-pizza-brown');
        } else {
            b.classList.remove('border-pizza-red', 'bg-pizza-red', 'text-white');
            b.classList.add('border-gray-200', 'text-pizza-brown');
        }
    });
});

// Close modal on overlay click
document.getElementById('successModal').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) {
        document.getElementById('closeModal').click();
    }
});

// ===== SCROLL ANIMATIONS =====
const fadeElements = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

fadeElements.forEach(el => observer.observe(el));

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    renderPizzas();
    lucide.createIcons();
});