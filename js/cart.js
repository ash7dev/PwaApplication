// Shopping Cart Functionality
import { showToast } from './app.js';
import { getTranslation } from './language.js';

// Cart data
let cart = [];

export function initCart() {
  // Load cart from localStorage
  loadCart();
  
  // Cart toggle button (for mobile)
  const cartBtn = document.createElement('button');
  cartBtn.className = 'cart-btn';
  cartBtn.innerHTML = '🛒 <span class="cart-count">0</span>';
  cartBtn.setAttribute('aria-label', 'View Cart');
  
  // Add to header
  const header = document.querySelector('.main-header');
  if (header) {
    header.appendChild(cartBtn);
  }
  
  // Cart toggle event
  cartBtn.addEventListener('click', toggleCart);
  
  // Close cart button
  const closeCartBtn = document.querySelector('.close-cart');
  if (closeCartBtn) {
    closeCartBtn.addEventListener('click', toggleCart);
  }
  
  // Cart overlay
  const cartOverlay = document.querySelector('.cart-overlay');
  if (cartOverlay) {
    cartOverlay.addEventListener('click', toggleCart);
  }
  
  // Checkout button
  const checkoutBtn = document.querySelector('.checkout-btn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', checkout);
  }
  
  // Update cart count
  updateCartCount();
}

// Toggle cart sidebar
function toggleCart() {
  const cartSidebar = document.querySelector('.cart-sidebar');
  const cartOverlay = document.querySelector('.cart-overlay');
  
  if (cartSidebar && cartOverlay) {
    cartSidebar.classList.toggle('active');
    cartOverlay.classList.toggle('active');
    
    // If opening cart, update cart items
    if (cartSidebar.classList.contains('active')) {
      renderCartItems();
    }
  }
}

// Add item to cart
export function addToCart(product, size) {
  // Check if item already in cart
  const existingItem = cart.find(item => 
    item.id === product.id && item.size === size
  );
  
  if (existingItem) {
    // Increment quantity
    existingItem.quantity += 1;
  } else {
    // Add new item
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      size: size,
      quantity: 1
    });
  }
  
  // Save cart and update UI
  saveCart();
  updateCartCount();
  
  // If cart is open, update items
  if (document.querySelector('.cart-sidebar').classList.contains('active')) {
    renderCartItems();
  }
}

// Remove item from cart
function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
  updateCartCount();
  renderCartItems();
}

// Update item quantity
function updateQuantity(index, change) {
  cart[index].quantity += change;
  
  // Remove item if quantity is 0
  if (cart[index].quantity <= 0) {
    removeFromCart(index);
  } else {
    saveCart();
    renderCartItems();
  }
}

// Render cart items
function renderCartItems() {
  const cartItemsContainer = document.getElementById('cart-items');
  if (!cartItemsContainer) return;
  
  // Clear container
  cartItemsContainer.innerHTML = '';
  
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `<p class="empty-cart">${getTranslation('cart.empty') || 'Votre panier est vide'}</p>`;
    document.getElementById('cart-total-amount').textContent = '0 CFA';
    return;
  }
  
  let total = 0;
  
  // Add each item
  cart.forEach((item, index) => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;
    
    const itemElement = document.createElement('div');
    itemElement.className = 'cart-item';
    
    itemElement.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="cart-item-image">
      <div class="cart-item-details">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${item.price.toFixed(2)}€</div>
        <div class="cart-item-size">Taille: ${item.size}</div>
        <div class="cart-item-quantity">
          <button class="quantity-btn decrease" data-index="${index}">-</button>
          <span>${item.quantity}</span>
          <button class="quantity-btn increase" data-index="${index}">+</button>
          <button class="remove-btn" data-index="${index}">🗑️</button>
        </div>
      </div>
    `;
    
    cartItemsContainer.appendChild(itemElement);
  });
  
  // Set total amount
  document.getElementById('cart-total-amount').textContent = `${total.toFixed(2)}CFA`;
  
  // Add event listeners to buttons
  document.querySelectorAll('.quantity-btn.decrease').forEach(btn => {
    btn.addEventListener('click', () => {
      updateQuantity(parseInt(btn.dataset.index), -1);
    });
  });
  
  document.querySelectorAll('.quantity-btn.increase').forEach(btn => {
    btn.addEventListener('click', () => {
      updateQuantity(parseInt(btn.dataset.index), 1);
    });
  });
  
  document.querySelectorAll('.remove-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      removeFromCart(parseInt(btn.dataset.index));
    });
  });
}

// Update cart count in UI
function updateCartCount() {
  const cartCount = document.querySelector('.cart-count');
  if (cartCount) {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = count;
    
    // Show/hide count badge
    if (count > 0) {
      cartCount.style.display = 'inline-block';
    } else {
      cartCount.style.display = 'none';
    }
  }
}

// Checkout function
function checkout() {
  if (cart.length === 0) {
    showToast('Votre panier est vide', 'error');
    return;
  }
  
  // In a real app, this would redirect to a checkout page
  showToast('Redirection vers le paiement...', 'success');
  
  // For demo purposes, we'll just clear the cart
  setTimeout(() => {
    cart = [];
    saveCart();
    updateCartCount();
    toggleCart();
  }, 2000);
}

// Save cart to localStorage
function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

// Load cart from localStorage
function loadCart() {
  const savedCart = localStorage.getItem('cart');
  if (savedCart) {
    cart = JSON.parse(savedCart);
  }
}