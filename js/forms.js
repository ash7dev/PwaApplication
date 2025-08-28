// Forms Handling
import { showToast } from './app.js';

export function initForms() {
  // Contact form submission
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Get form data
      const name = document.getElementById('contact-name').value;
      const email = document.getElementById('contact-email').value;
      const subject = document.getElementById('contact-subject').value;
      const message = document.getElementById('contact-message').value;
      
      // In a real app, this would send the form data to a server
      console.log('Contact form submission:', { name, email, subject, message });
      
      // Show success message
      showToast('Votre message a été envoyé avec succès!', 'success');
      
      // Reset form
      contactForm.reset();
    });
  }
  
  // Custom order form submission
  const customForm = document.getElementById('custom-form');
  if (customForm) {
    customForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Get form data
      const name = document.getElementById('custom-name').value;
      const email = document.getElementById('custom-email').value;
      const phone = document.getElementById('custom-phone').value;
      const type = document.getElementById('custom-type').value;
      const details = document.getElementById('custom-details').value;
      
      // In a real app, this would send the form data to a server
      console.log('Custom order submission:', { name, email, phone, type, details });
      
      // Show success message
      showToast('Votre demande de devis a été envoyée. Nous vous contacterons bientôt!', 'success');
      
      // Reset form
      customForm.reset();
    });
  }
  
  // Newsletter subscription
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const email = newsletterForm.querySelector('input[type="email"]').value;
      
      // In a real app, this would subscribe the email to a newsletter service
      console.log('Newsletter subscription:', email);
      
      // Show success message
      showToast('Vous êtes maintenant inscrit à notre newsletter!', 'success');
      
      // Reset form
      newsletterForm.reset();
    });
  }
}