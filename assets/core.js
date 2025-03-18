// Core JavaScript functionality for the Contara theme

document.addEventListener('DOMContentLoaded', () => {
  // Initialize mobile menu
  initializeMobileMenu();
  
  // Initialize cart functionality
  initializeCart();
  
  // Initialize any other global functionality
  setupEventListeners();
});

function initializeMobileMenu() {
  const mobileMenuToggle = document.querySelector('[aria-label="Toggle menu"]');
  
  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
      const mobileMenu = document.querySelector('.mobile-menu');
      if (mobileMenu) {
        mobileMenu.classList.toggle('hidden');
      }
    });
  }
}

function initializeCart() {
  // Listen for custom events when items are added to cart
  window.addEventListener('cart:updated', (event) => {
    updateCartCount(event.detail);
  });
}

function updateCartCount(details) {
  // Update any cart count elements on the page
  const cartCountElements = document.querySelectorAll('.cart-count');
  
  fetch('/cart.js')
    .then(response => response.json())
    .then(cart => {
      cartCountElements.forEach(element => {
        element.textContent = cart.item_count;
        
        // Make the count visible if items in cart
        if (cart.item_count > 0) {
          element.classList.remove('hidden');
        } else {
          element.classList.add('hidden');
        }
      });
    })
    .catch(error => {
      console.error('Error fetching cart:', error);
    });
}

function setupEventListeners() {
  // Add any global event listeners here
  
  // For example, handle quantity inputs
  document.querySelectorAll('.quantity-input').forEach(input => {
    const minusBtn = input.parentNode.querySelector('.quantity-minus');
    const plusBtn = input.parentNode.querySelector('.quantity-plus');
    
    if (minusBtn) {
      minusBtn.addEventListener('click', () => {
        const currentValue = parseInt(input.value, 10);
        if (currentValue > 1) {
          input.value = currentValue - 1;
          input.dispatchEvent(new Event('change'));
        }
      });
    }
    
    if (plusBtn) {
      plusBtn.addEventListener('click', () => {
        const currentValue = parseInt(input.value, 10);
        input.value = currentValue + 1;
        input.dispatchEvent(new Event('change'));
      });
    }
  });
} 