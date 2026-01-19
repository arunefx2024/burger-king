// Data Array
const burgers = [
    { id: 1, name: "The Classic Burger", price: 9.50, img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500" },
    { id: 2, name: "Cheese Explosion", price: 11.99, img: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=500" },
    { id: 3, name: "Bacon BBQ King", price: 13.50, img: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=500" },
    { id: 4, name: "Spicy Volcano", price: 10.25, img: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=500" },
    { id: 5, name: "Mushroom Swiss", price: 12.00, img: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=500" },
    { id: 6, name: "Veggie Garden", price: 8.99, img: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=500" }
];

let cart = [];
let user = { name: "", phone: "" };

// 1. Handle Login
function handleLogin() {
    const name = document.getElementById('user-name').value;
    const phone = document.getElementById('user-phone').value;

    if (name.trim() && phone.trim()) {
        user.name = name;
        user.phone = phone;
        document.getElementById('login-overlay').style.display = 'none';
        document.getElementById('main-app').style.display = 'block';
        loadMenu();
    } else {
        alert("Please enter your name and phone number!");
    }
}

// 2. Load Menu Items
function loadMenu() {
    const container = document.getElementById('menu-container');
    container.innerHTML = burgers.map(item => `
        <div class="burger-card">
            <img src="${item.img}" alt="${item.name}">
            <div class="card-content">
                <h3>${item.name}</h3>
                <p class="price-tag">$${item.price.toFixed(2)}</p>
                <button class="btn-main" onclick="addToCart(${item.id})">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

// 3. Cart Logic
function addToCart(id) {
    const item = burgers.find(b => b.id === id);
    cart.push(item);
    updateCartUI();
}

function updateCartUI() {
    const list = document.getElementById('cart-items-list');
    const total = document.getElementById('cart-total');
    const count = document.getElementById('cart-count');

    count.innerText = cart.length;
    
    if (cart.length === 0) {
        list.innerHTML = "<p>Your cart is empty.</p>";
        total.innerText = "0.00";
        return;
    }

    list.innerHTML = cart.map((item) => `
        <div class="cart-item">
            <span>${item.name}</span>
            <span>$${item.price.toFixed(2)}</span>
        </div>
    `).join('');

    const sum = cart.reduce((acc, current) => acc + current.price, 0);
    total.innerText = sum.toFixed(2);
}

function toggleCart() {
    document.getElementById('cart-panel').classList.toggle('active');
}

// 4. Place Order & Confirm
function placeOrder() {
    if (cart.length === 0) return alert("Your cart is empty!");

    const finalTotal = document.getElementById('cart-total').innerText;
    
    // Set Confirmation Text
    document.getElementById('confirm-title').innerText = `Order Confirmed, ${user.name}!`;
    document.getElementById('confirm-body').innerHTML = `
        Your order for <strong>$${finalTotal}</strong> is being prepared.<br>
        We will contact you at <strong>${user.phone}</strong> when it's ready!
    `;

    document.getElementById('confirm-modal').style.display = 'flex';
    
    // Clear Cart
    cart = [];
    updateCartUI();
    toggleCart();
}

function closeConfirmation() {
    document.getElementById('confirm-modal').style.display = 'none';
}