// Modal Functionality
export function initModal() {
  // Close modal when clicking the X or outside the modal
  document.querySelectorAll('.modal').forEach(modal => {
    const closeButton = modal.querySelector('.close-modal');
    
    if (closeButton) {
      closeButton.addEventListener('click', () => {
        modal.style.display = 'none';
      });
    }
    
    // Close modal when clicking outside the content
    window.addEventListener('click', (event) => {
      if (event.target === modal) {
        modal.style.display = 'none';
      }
    });
  });
  
  // Close admin panel when clicking the X
  const adminPanel = document.getElementById('admin-panel');
  const closeAdminButton = document.querySelector('.close-admin-panel');
  
  if (adminPanel && closeAdminButton) {
    closeAdminButton.addEventListener('click', () => {
      adminPanel.style.display = 'none';
    });
  }
  
  // Setup hidden admin link in footer
  setupAdminAccess();
}

// Setup admin access through hidden link
function setupAdminAccess() {
  const footer = document.querySelector('.footer-bottom');
  
  if (footer) {
    const adminLink = document.createElement('button');
    adminLink.className = 'admin-link';
    adminLink.textContent = 'Admin';
    adminLink.setAttribute('aria-label', 'Admin Access');
    
    adminLink.addEventListener('click', () => {
      // Check if already logged in
      const isLoggedIn = localStorage.getItem('adminLoggedIn') === 'true';
      
      if (isLoggedIn) {
        // Show admin panel directly
        document.getElementById('admin-panel').style.display = 'block';
      } else {
        // Show login modal
        document.getElementById('login-modal').style.display = 'block';
      }
    });
    
    footer.appendChild(adminLink);
  }
  
  // Setup login form
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const username = document.getElementById('login-username').value;
      const password = document.getElementById('login-password').value;
      
      // Simple authentication (in a real app, this would involve secure authentication)
      if (username === 'admin' && password === 'admin123') {
        localStorage.setItem('adminLoggedIn', 'true');
        document.getElementById('login-modal').style.display = 'none';
        document.getElementById('admin-panel').style.display = 'block';
      } else {
        alert('Identifiants incorrects');
      }
    });
  }
}