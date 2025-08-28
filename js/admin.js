// Admin Panel Functionality
import { products } from './catalog.js';
import { showToast } from './app.js';

// Sample orders data
const orders = [
  {
    id: 1,
    customer: 'Aliou Fall',
    date: '2025-03-15',
    status: 'completed',
    total: 22900.98
  },
  {
    id: 2,
    customer: 'Thiam fallou',
    date: '2025-03-16',
    status: 'processing',
    total: 79000.99
  },
  {
    id: 3,
    customer: 'koita Mariam',
    date: '2025-03-18',
    status: 'pending',
    total: 14900.99
  }
];

export function initAdmin() {
  // Switch between admin tabs
  const adminTabs = document.querySelectorAll('.admin-tab');
  adminTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const tabId = tab.dataset.tab;
      
      // Update active tab
      adminTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      // Show selected tab content
      document.querySelectorAll('.admin-tab-content').forEach(content => {
        content.classList.remove('active');
      });
      document.getElementById(`${tabId}-tab`).classList.add('active');
    });
  });
  
  // Load product data
  loadProductsTable();
  
  // Load order data
  loadOrdersTable();
  
  // Load statistics
  loadStatistics();
  
  // Setup product form
  setupProductForm();
  
  // Initialize product management buttons
  initProductManagement();
  
  // Setup modal close buttons
  setupModalClosers();
}

// Load products into admin table
function loadProductsTable() {
  const tableBody = document.getElementById('products-table-body');
  if (!tableBody) return;
  
  tableBody.innerHTML = '';
  
  if (products.length === 0) {
    const row = document.createElement('tr');
    row.innerHTML = '<td colspan="5" class="text-center">Aucun produit trouvé</td>';
    tableBody.appendChild(row);
    return;
  }
  
  products.forEach(product => {
    const row = document.createElement('tr');
    
    row.innerHTML = `
      <td>${product.id}</td>
      <td>${product.name}</td>
      <td>${product.price ? product.price.toFixed(2) : '0.00'} CFA</td>
      <td>${product.category || 'Non catégorisé'}</td>
      <td class="table-actions">
        <button class="edit-btn" data-id="${product.id}">✏️</button>
        <button class="delete-btn" data-id="${product.id}">🗑️</button>
      </td>
    `;
    
    tableBody.appendChild(row);
  });
  
  // Add event listeners to edit and delete buttons
  document.querySelectorAll('.edit-btn').forEach(button => {
    button.addEventListener('click', () => {
      const productId = parseInt(button.dataset.id, 10);
      editProduct(productId);
    });
  });
  
  document.querySelectorAll('.delete-btn').forEach(button => {
    button.addEventListener('click', () => {
      const productId = parseInt(button.dataset.id, 10);
      deleteProduct(productId);
    });
  });
}

// Load orders into admin table
function loadOrdersTable() {
  const tableBody = document.getElementById('orders-table-body');
  if (!tableBody) return;
  
  tableBody.innerHTML = '';
  
  if (orders.length === 0) {
    const row = document.createElement('tr');
    row.innerHTML = '<td colspan="6" class="text-center">Aucune commande trouvée</td>';
    tableBody.appendChild(row);
    return;
  }
  
  orders.forEach(order => {
    const row = document.createElement('tr');
    
    const statusClass = order.status === 'completed' ? 'success' : 
                        order.status === 'processing' ? 'warning' : 'error';
    
    row.innerHTML = `
      <td>${order.id}</td>
      <td>${order.customer}</td>
      <td>${formatDate(order.date)}</td>
      <td class="${statusClass}">${capitalizeFirstLetter(order.status)}</td>
      <td>${order.total.toFixed(2)} CFA</td>
      <td class="table-actions">
        <button class="edit-btn" data-id="${order.id}">✏️</button>
      </td>
    `;
    
    tableBody.appendChild(row);
  });
}

// Load statistics data
function loadStatistics() {
  document.getElementById('total-products').textContent = products.length;
  document.getElementById('total-orders').textContent = orders.length;
  
  // Calculate total revenue
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  document.getElementById('total-revenue').textContent = `${totalRevenue.toFixed(2)} CFA`;
  
  // Get page views from localStorage
  const pageViews = localStorage.getItem('pageViews') || '0';
  document.getElementById('total-views').textContent = pageViews;
  
  // Setup chart if we had a chart library
  // In a real implementation, we would use Chart.js or similar
  document.getElementById('sales-chart').innerHTML = 'Charts would be implemented with a library like Chart.js';
}

// Setup product form functionality
function setupProductForm() {
  const productForm = document.getElementById('product-form');
  if (!productForm) return;
  
  productForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Validation basique
    const nameInput = document.getElementById('product-name');
    const priceInput = document.getElementById('product-price');
    
    if (!nameInput.value.trim()) {
      showToast('Le nom du produit est requis', 'error');
      nameInput.focus();
      return;
    }
    
    if (!priceInput.value || parseFloat(priceInput.value) < 0) {
      showToast('Le prix doit être un nombre positif', 'error');
      priceInput.focus();
      return;
    }
    
    const productId = productForm.dataset.productId;
    const isEditing = !!productId;
    
    // Get form data
    const product = {
      name: nameInput.value.trim(),
      price: parseFloat(priceInput.value),
      category: document.getElementById('product-category').value.trim(),
      type: document.getElementById('product-type').value.trim(),
      material: document.getElementById('product-material').value.trim(),
      description: document.getElementById('product-description').value.trim(),
      images: document.getElementById('product-images').value
               .split(',')
               .map(url => url.trim())
               .filter(url => url !== '')
    };
    
    try {
      if (isEditing) {
        // Update existing product
        const parsedId = parseInt(productId, 10);
        const index = products.findIndex(p => p.id === parsedId);
        
        if (index !== -1) {
          // Conserver l'ID original et fusionner avec les nouvelles données
          products[index] = { 
            ...products[index], 
            ...product 
          };
          
          // Sauvegarde en local storage (optionnel pour la persistence)
          saveProductsToStorage();
          
          showToast('Produit mis à jour avec succès', 'success');
        } else {
          showToast('Erreur: Produit non trouvé', 'error');
          console.error(`Produit avec ID ${parsedId} introuvable`);
        }
      } else {
        // Add new product
        let newId = 1;
        if (products.length > 0) {
          newId = Math.max(...products.map(p => p.id)) + 1;
        }
        
        products.push({
          id: newId,
          ...product
        });
        
        // Sauvegarde en local storage (optionnel pour la persistence)
        saveProductsToStorage();
        
        showToast('Produit ajouté avec succès', 'success');
      }
      
      // Close modal and refresh table
      closeModal('product-form-modal');
      productForm.reset();
      productForm.removeAttribute('data-product-id'); // Reset the product ID attribute
      loadProductsTable();
      loadStatistics();
    } catch (error) {
      showToast('Une erreur est survenue', 'error');
      console.error('Erreur lors de la manipulation des produits:', error);
    }
  });
}

// Helper function to save products to localStorage
function saveProductsToStorage() {
  try {
    localStorage.setItem('products', JSON.stringify(products));
  } catch (error) {
    console.error('Erreur lors de la sauvegarde des produits:', error);
  }
}

// Initialize product management buttons
function initProductManagement() {
  // Add product button
  const addProductBtn = document.querySelector('.add-product-btn');
  if (addProductBtn) {
    addProductBtn.addEventListener('click', () => {
      // Reset form and prepare for adding new product
      const form = document.getElementById('product-form');
      form.reset();
      form.removeAttribute('data-product-id');
      
      document.getElementById('product-form-title').textContent = 'Ajouter un produit';
      document.getElementById('product-form-modal').style.display = 'block';
    });
  }
}

// Setup modal close buttons
function setupModalClosers() {
  // Close modal when clicking on X or cancel button
  document.querySelectorAll('.modal .close-btn, .modal .cancel-btn').forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      const modal = button.closest('.modal');
      if (modal) {
        closeModal(modal.id);
      }
    });
  });
  
  // Close modal when clicking outside
  document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal(modal.id);
      }
    });
  });
}

// Helper function to close modals
function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.style.display = 'none';
  }
}

// Edit product function
function editProduct(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) {
    showToast('Produit non trouvé', 'error');
    return;
  }
  
  // Fill form with product data
  const form = document.getElementById('product-form');
  form.dataset.productId = productId;
  
  document.getElementById('product-name').value = product.name || '';
  document.getElementById('product-price').value = product.price || 0;
  document.getElementById('product-category').value = product.category || '';
  document.getElementById('product-type').value = product.type || '';
  document.getElementById('product-material').value = product.material || '';
  document.getElementById('product-description').value = product.description || '';
  document.getElementById('product-images').value = (product.images || []).join(', ');
  
  document.getElementById('product-form-title').textContent = 'Modifier le produit';
  document.getElementById('product-form-modal').style.display = 'block';
}

// Delete product function
function deleteProduct(productId) {
  if (confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
    const index = products.findIndex(p => p.id === productId);
    if (index !== -1) {
      products.splice(index, 1);
      
      // Sauvegarde en local storage (optionnel pour la persistence)
      saveProductsToStorage();
      
      showToast('Produit supprimé avec succès', 'success');
      loadProductsTable();
      loadStatistics();
    } else {
      showToast('Erreur: Produit non trouvé', 'error');
    }
  }
}

// Helper function to format dates
function formatDate(dateString) {
  try {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  } catch (error) {
    console.error('Erreur lors du formatage de la date:', error);
    return dateString; // Fallback au format d'origine
  }
}

// Helper function to capitalize first letter
function capitalizeFirstLetter(string) {
  if (!string) return '';
  return string.charAt(0).toUpperCase() + string.slice(1);
}