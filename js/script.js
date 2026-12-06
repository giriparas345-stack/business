
const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 2500,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
  },
  {
    id: 2,
    name: "Smart Watch",
    category: "Electronics",
    price: 3500,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
  },
  {
    id: 3,
    name: "Classic Sneakers",
    category: "Fashion",
    price: 2800,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
  },
  {
    id: 4,
    name: "Premium Backpack",
    category: "Accessories",
    price: 1800,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
  },
  {
    id: 5,
    name: "Digital Camera",
    category: "Electronics",
    price: 12500,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500"
  },
  {
    id: 6,
    name: "Fashion Jacket",
    category: "Fashion",
    price: 3200,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500"
  },
  {
    id: 7,
    name: "Sunglasses",
    category: "Accessories",
    price: 1200,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
  },
  {
    id: 8,
    name: "Running Shoes",
    category: "Fashion",
    price: 4000,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
  }
];

// Load saved cart
let cart = JSON.parse(localStorage.getItem("pgstar-cart") || "[]");

const productGrid = document.getElementById("product-grid");

function displayProducts() {
  const search = document.getElementById("search").value.toLowerCase();
  const category = document.getElementById("category").value;

  const filtered = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(search);
    const matchesCategory =
      category === "all" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  if (filtered.length === 0) {
    productGrid.innerHTML = "<p>No products found.</p>";
    return;
  }

  productGrid.innerHTML = filtered.map(product => `
    <article class="product-card">
      <img
        class="product-image"
        src="${product.image}"
        alt="${product.name}"
        loading="lazy"
      >
      <div class="product-info">
        <small>${product.category}</small>
        <h3>${product.name}</h3>
        <div class="product-price">
          Rs. ${product.price.toLocaleString("en-IN")}
        </div>
        <button class="add-btn" onclick="addToCart(${product.id})">
          + Add to Cart
        </button>
      </div>
    </article>
  `).join("");
}

function saveCart() {
  localStorage.setItem("pgstar-cart", JSON.stringify(cart));
}

function addToCart(id) {
  const product = products.find(item => item.id === id);
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1
    });
  }

  saveCart();
  updateCart();
  alert(product.name + " added to cart!");
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  updateCart();
}

function changeQuantity(id, amount) {
  const item = cart.find(item => item.id === id);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    removeFromCart(id);
    return;
  }

  saveCart();
  updateCart();
}

function updateCart() {
  const count = cart.reduce(
    (total, item) => total + item.quantity, 0
  );

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  document.getElementById("cart-count").textContent = count;
  document.getElementById("cart-total").textContent =
    total.toLocaleString("en-IN");

  const cartItems = document.getElementById("cart-items");

  if (cart.length === 0) {
    cartItems.innerHTML =
      '<p class="empty-cart">Your cart is empty 🛒</p>';
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div>
        <strong>${item.name}</strong>
        <p>Rs. ${item.price.toLocaleString("en-IN")}</p>
        <button onclick="changeQuantity(${item.id}, -1)">−</button>
        <span> ${item.quantity} </span>
        <button onclick="changeQuantity(${item.id}, 1)">+</button>
      </div>
      <div>
        <strong>Rs. ${(item.price * item.quantity)
          .toLocaleString("en-IN")}</strong>
        <br><br>
        <button onclick="removeFromCart(${item.id})">
          Remove
        </button>
      </div>
    </div>
  `).join("");
}

function toggleCart() {
  document.getElementById("cart-panel")
    .classList.toggle("active");

  document.getElementById("cart-overlay")
    .classList.toggle("active");
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  alert(
    "PG STAR Demo Checkout\n" +
    "Total: Rs. " + total.toLocaleString("en-IN") +
    "\nThis is a demo. Online payment is not connected yet."
  );
}

// Search and category filter
document.getElementById("search")
  .addEventListener("input", displayProducts);

document.getElementById("category")
  .addEventListener("change", displayProducts);

// Current year
document.getElementById("year").textContent =
  new Date().getFullYear();

// Initial display
displayProducts();
updateCart();
