// Catalog and Product Management
import { showToast } from './app.js';
import { addToCart } from './cart.js';

// Sample products data (in a real app, this would come from a database)
let products = [
  {
    id: 1,
    name: 'Costume Veste en Laine sur mesure',
    price: 75000.00,
    category: 'homme',
    type: 'veste',
    material: 'laine',
    description: 'Costume Veste en laine de haute qualité avec une coupe sur mesure. Parfaite pour un look professionnel et élégant.',
    images: [
      '../images/Homme1.jpg',
      '../images/Homme1-2.jpg',
      '../images/Homme1-3.jpg'
    ]
  },
  {
    id: 2,
    name: 'Taille Basse Corset ',
    price: 45000.00,
    category: 'femme',
    type: 'robe',
    material: 'Dentelle',
    description: ' Taille Basse Corset élégante en Dentelle Bordée véritable avec des finitions soignées. Parfaite pour les occasions spéciales.',
    images: [
      '../images/Femme4.jpg',
      '../images/Femme4-3.jpg',
      '../images/Femme4-2.jpg'
    ]
  },
  {
    id: 3,
    name: 'Grand Boubou',
    price: 90000.00,
    category: 'homme',
    type: 'boubou',
    material: 'Bazin',
    description: 'Grand boubou de haute qualité avec une coupe sur mesure. Parfaite pour un look professionnel, élégant et Culturel.',
    images: [
      '../images/Homme2.jpg',
      '../images/Homme2-2.jpg'
    ]
  },
  {
    id: 4,
    name: 'Robe Corset ',
    price: 75000.00,
    category: 'femme',
    type: 'robe',
    material: 'Dentelle',
    description: 'Corset Moderne en Dentelle Bordée avec des finitions soignées. Coupe moderne et matière respectueuse de l\'environnement.',
    images: [
      '../images/Femme2-2.jpg',
      '../images/Femme2-3.jpg',
      '../images/Femme2.jpg'
    ]
  },
  {
    id: 5,
    name: 'Robe en Soie ',
    price: 25000.00,
    category: 'femme',
    type: 'robe',
    material: 'soie',
    description: 'robe en soie véritable avec des finition bien soft. Un must pour votre garde-robe.',
    images: [
      '../images/Femme3.jpg',
      '../images/Femme3-2.jpg',
      '../images/Femme3-3.jpg'
    ]
  },
  {
    id: 6,
    name: 'Costume Africain',
    price: 45000.00,
    category: 'homme',
    type: 'veste',
    material: 'Bazin',
    description: 'Costume Africain de qualité supérieure avec un ajustement parfait. Confectionné sur mesure pour un confort optimal.',
    images: [
      '../images/Homme4.jpg',
      '../images/Homme4-1.jpg',
    ]
  },
  {
    id: 7,
    name: 'Grand Boubou',
    price: 45000.00,
    category: 'homme',
    type: 'boubou',
    material: 'Bazin',
    description: 'Grand boubou Africain de qualité supérieure avec un ajustement parfait. Confectionné sur mesure pour un confort optimal.',
    images: [
      '../images/Homme3.jpg',
      '../images/Homme3-2.jpg',
    ]
  },
  {
    id: 8,
    name: 'Robe Corset ',
    price: 65000.00,
    category: 'femme',
    type: 'robe',
    material: 'Dentelle',
    description: 'Corset Moderne en Dentelle Bordée avec des finitions soignées. Coupe moderne et matière respectueuse de l\'environnement.',
    images: [
      '../images/Femme5.jpg',
      '../images/Femme5-1.jpg',
      '../images/Femme5-3.jpg'
    ]
  }
];

// Initialize the catalog display
export function initCatalog() {
  const productsContainer = document.getElementById('products-container');
  if (!productsContainer) return;
  
  // Render all products initially
  renderProducts(products, productsContainer);
  
  // Set up filter buttons
  setupFilters();
}

// Render products based on filters
function renderProducts(filteredProducts, container) {
  container.innerHTML = '';
  
  if (filteredProducts.length === 0) {
    container.innerHTML = '<p class="no-results">Aucun produit ne correspond à votre recherche.</p>';
    return;
  }
  
  filteredProducts.forEach(product => {
    const productCard = document.createElement('div');
    productCard.className = 'product-card';
    productCard.dataset.id = product.id;
    
    productCard.innerHTML = `
      <div class="product-image-container">
        <img src="${product.images[0]}" alt="${product.name}" class="product-image">
      </div>
      <div class="product-info">
        <h3 class="product-name">${product.name}</h3>
        <div class="product-price">${product.price.toFixed(2)} CFA</div>
        <div class="product-category">${getCategoryLabel(product.category)}</div>
      </div>
    `;
    
    // Add click event to show product details
    productCard.addEventListener('click', () => {
      openProductModal(product);
    });
    
    container.appendChild(productCard);
  });
}

// Set up filter functionality
function setupFilters() {
  // Category filters
  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Update active state
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      
      // Apply filters
      applyFilters();
    });
  });
  
  // Advanced filters
  const priceFilter = document.getElementById('price-filter');
  const materialFilter = document.getElementById('material-filter');
  const typeFilter = document.getElementById('type-filter');
  
  [priceFilter, materialFilter, typeFilter].forEach(filter => {
    if (filter) {
      filter.addEventListener('change', applyFilters);
    }
  });
}

// Apply all active filters
function applyFilters() {
  const categoryFilter = document.querySelector('.filter-btn.active').dataset.filter;
  const priceFilter = document.getElementById('price-filter').value;
  const materialFilter = document.getElementById('material-filter').value;
  const typeFilter = document.getElementById('type-filter').value;
  
  let filteredProducts = [...products];
  
  // Apply category filter
  if (categoryFilter !== 'all') {
    filteredProducts = filteredProducts.filter(product => product.category === categoryFilter);
  }
  
  // Apply price filter
  if (priceFilter !== 'all') {
    if (priceFilter === '0-50') {
      filteredProducts = filteredProducts.filter(product => product.price <= 50);
    } else if (priceFilter === '50-100') {
      filteredProducts = filteredProducts.filter(product => product.price > 50 && product.price <= 100);
    } else if (priceFilter === '100+') {
      filteredProducts = filteredProducts.filter(product => product.price > 100);
    }
  }
  
  // Apply material filter
  if (materialFilter !== 'all') {
    filteredProducts = filteredProducts.filter(product => product.material === materialFilter);
  }
  
  // Apply type filter
  if (typeFilter !== 'all') {
    filteredProducts = filteredProducts.filter(product => product.type === typeFilter);
  }
  
  // Render filtered products
  renderProducts(filteredProducts, document.getElementById('products-container'));
}

// Open product detail modal
export function openProductModal(product) {
  const modal = document.getElementById('product-modal');
  const mainImage = document.getElementById('main-product-image');
  const thumbnailContainer = document.getElementById('thumbnail-container');
  
  // Set product details
  document.getElementById('modal-product-name').textContent = product.name;
  document.getElementById('modal-product-price').textContent = `${product.price.toFixed(2)} CFA`;
  document.getElementById('modal-product-description').textContent = product.description;
  document.getElementById('modal-product-material').textContent = getMaterialLabel(product.material);
  document.getElementById('modal-product-category').textContent = getCategoryLabel(product.category);
  
  // Set main image
  mainImage.src = product.images[0];
  mainImage.alt = product.name;
  
  // Reset all thumbnails
  thumbnailContainer.innerHTML = '';
  
  // Create thumbnails
  product.images.forEach((image, index) => {
    const thumbnail = document.createElement('img');
    thumbnail.src = image;
    thumbnail.alt = `${product.name} - Image ${index + 1}`;
    thumbnail.className = `thumbnail ${index === 0 ? 'active' : ''}`;
    
    thumbnail.addEventListener('click', () => {
      mainImage.src = image;
      document.querySelectorAll('.thumbnail').forEach(thumb => thumb.classList.remove('active'));
      thumbnail.classList.add('active');
    });
    
    thumbnailContainer.appendChild(thumbnail);
  });
  
  // Set up Add to Cart button
  const addToCartBtn = document.querySelector('.add-to-cart-btn');
  if (addToCartBtn) {
    addToCartBtn.onclick = function() {
      const selectedSize = document.querySelector('.size-btn.active')?.dataset.size || 'M';
      addToCart(product, selectedSize);
      showToast('Produit ajouté au panier', 'success');
    };
  }
  
  // Set up Custom Order button
  const customOrderBtn = document.querySelector('.custom-order-btn');
  if (customOrderBtn) {
    customOrderBtn.onclick = function() {
      modal.style.display = 'none';
      document.getElementById('custom-type').value = product.type;
      document.getElementById('custom-details').value = `Je souhaite commander ${product.name} sur mesure.`;
      document.getElementById('custom').scrollIntoView({ behavior: 'smooth' });
    };
  }
  
  // Set up size buttons
  const sizeButtons = document.querySelectorAll('.size-btn');
  sizeButtons.forEach(button => {
    button.addEventListener('click', () => {
      sizeButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
    });
  });
  
  // Default to Medium size selected
  const mediumSizeBtn = document.querySelector('.size-btn[data-size="M"]');
  if (mediumSizeBtn) {
    mediumSizeBtn.classList.add('active');
  }
  
  // Show modal
  modal.style.display = 'block';
}

// Set up product detail functionality
export function setupProductDetail() {
  const modal = document.getElementById('product-modal');
  const closeButton = modal.querySelector('.close-modal');
  
  // Close when clicking the X
  closeButton.addEventListener('click', () => {
    modal.style.display = 'none';
  });
  
  // Close when clicking outside the modal content
  window.addEventListener('click', (event) => {
    if (event.target === modal) {
      modal.style.display = 'none';
    }
  });
  
  // Image zoom functionality
  const mainImage = document.getElementById('main-product-image');
  const lens = document.querySelector('.image-zoom-lens');
  const result = document.querySelector('.image-zoom-result');
  
  if (mainImage && lens && result) {
    mainImage.addEventListener('mouseover', () => {
      document.querySelector('.image-zoom-container').style.display = 'block';
    });
    
    mainImage.addEventListener('mouseout', () => {
      document.querySelector('.image-zoom-container').style.display = 'none';
    });
    
    mainImage.addEventListener('mousemove', (e) => {
      // Skip zoom on mobile
      if (window.innerWidth <= 768) return;
      
      const pos = getCursorPosition(e);
      let x = pos.x - (lens.offsetWidth / 2);
      let y = pos.y - (lens.offsetHeight / 2);
      
      // Prevent lens from going outside the image
      if (x > mainImage.width - lens.offsetWidth) {x = mainImage.width - lens.offsetWidth;}
      if (x < 0) {x = 0;}
      if (y > mainImage.height - lens.offsetHeight) {y = mainImage.height - lens.offsetHeight;}
      if (y < 0) {y = 0;}
      
      lens.style.left = x + "px";
      lens.style.top = y + "px";
      
      const cx = result.offsetWidth / lens.offsetWidth;
      const cy = result.offsetHeight / lens.offsetHeight;
      
      result.style.backgroundImage = `url('${mainImage.src}')`;
      result.style.backgroundSize = (mainImage.width * cx) + "px " + (mainImage.height * cy) + "px";
      result.style.backgroundPosition = "-" + (x * cx) + "px -" + (y * cy) + "px";
    });
  }
}

// Helper function to get cursor position
function getCursorPosition(e) {
  const image = document.getElementById('main-product-image');
  let x = 0, y = 0;
  e = e || window.event;
  
  const bounds = image.getBoundingClientRect();
  x = e.pageX - bounds.left;
  y = e.pageY - bounds.top;
  
  x = x - window.pageXOffset;
  y = y - window.pageYOffset;
  
  return {x, y};
}

// Helper functions to get translated category and material labels
function getCategoryLabel(category) {
  const categories = {
    'homme': 'Homme',
    'femme': 'Femme'
  };
  return categories[category] || category;
}

function getMaterialLabel(material) {
  const materials = {
    'wax': 'Wax',
    'soie': 'Soie',
    'boubou': 'Boubou',
    'bazin': 'Bazin',
    'TDentelle': 'dentelle',
    'laine': 'Laine',
  };
  return materials[material] || material;
}

// Export products data for use in other modules
export { products };