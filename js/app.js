// Main App Controller
import { initThemeToggle } from './theme.js';
import { initCatalog, setupProductDetail } from './catalog.js';
import { initModal } from './modal.js';
import { initForms } from './forms.js';
import { initLanguage } from './language.js';
import { initAdmin } from './admin.js';
import { initCart } from './cart.js';
import { registerServiceWorker } from './service-worker-registration.js';

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
  // Register service worker for PWA functionality
  registerServiceWorker();
  
  // Initialize UI components
  initThemeToggle();
  initLanguage();
  initModal();
  initForms();
  initCatalog();
  setupProductDetail();
  initCart();
  initAdmin();
  
  // Initialize mobile menu toggle
  initMobileMenu();
  
  // Increment page view count in analytics
  incrementPageView();
});

// Mobile menu toggle functionality
function initMobileMenu() {
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      navLinks.classList.toggle('active');
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!menuToggle.contains(e.target) && !navLinks.contains(e.target) && navLinks.classList.contains('active')) {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('active');
      }
    });
    
    // Close menu when clicking on navigation links
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }
}

// Utility function to show toast messages
export function showToast(message, type = 'success', duration = 3000) {
  const toastContainer = document.getElementById('toast-container');
  
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  
  toastContainer.appendChild(toast);
  
  // Remove toast after duration
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => {
      toastContainer.removeChild(toast);
    }, 300);
  }, duration);
}

// Analytics function to track page views
function incrementPageView() {
  let pageViews = parseInt(localStorage.getItem('pageViews') || '0');
  pageViews++;
  localStorage.setItem('pageViews', pageViews.toString());
  
  // Update admin stats if admin panel is open
  if (document.getElementById('total-views')) {
    document.getElementById('total-views').textContent = pageViews;
  }
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      const headerHeight = document.querySelector('.main-header').offsetHeight;
      const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});