// Product page specific JavaScript

document.addEventListener('DOMContentLoaded', () => {
  // Initialize product functionality
  initializeProductVariants();
  initializeProductGallery();
  initializeProductQuantity();
  initializeAddToCart();
});

function initializeProductVariants() {
  // Handle variant selection
  const variantSelectors = document.querySelectorAll('.product__option button');
  
  if (variantSelectors.length > 0) {
    variantSelectors.forEach(button => {
      button.addEventListener('click', () => {
        // Update selected state
        const optionGroup = button.closest('.product__option');
        
        if (optionGroup) {
          const buttons = optionGroup.querySelectorAll('button');
          buttons.forEach(btn => {
            btn.classList.remove('border-primary', 'bg-primary/10');
            btn.classList.add('hover:border-gray-400');
          });
          
          button.classList.add('border-primary', 'bg-primary/10');
          button.classList.remove('hover:border-gray-400');
        }
      });
    });
  }
}

function initializeProductGallery() {
  // Handle image gallery
  const thumbnails = document.querySelectorAll('.product__thumbnail-item img');
  const featuredImage = document.querySelector('.product__featured-media-wrapper img');
  
  if (thumbnails.length > 0 && featuredImage) {
    thumbnails.forEach(thumbnail => {
      thumbnail.addEventListener('click', () => {
        featuredImage.src = thumbnail.src.replace('200x', '1000x');
        
        // Update active state on thumbnails
        thumbnails.forEach(thumb => {
          thumb.classList.remove('border-primary');
          thumb.classList.add('border');
        });
        
        thumbnail.classList.add('border-primary');
      });
    });
  }
  
  // Handle media viewing (videos, 3D models)
  const mediaItems = document.querySelectorAll('[data-media-id]');
  
  if (mediaItems.length > 0) {
    mediaItems.forEach(item => {
      if (item.classList.contains('product__media-model')) {
        // Handle 3D model viewer initialization
        const modelViewer = item.querySelector('model-viewer');
        
        if (modelViewer) {
          modelViewer.addEventListener('load', () => {
            // Model is loaded
          });
        }
      } else if (item.classList.contains('product__media-video')) {
        // Handle video player
        const video = item.querySelector('video');
        
        if (video) {
          video.addEventListener('loadedmetadata', () => {
            // Video is loaded
          });
        }
      }
    });
  }
}

function initializeProductQuantity() {
  // Handle quantity selector
  const quantityInput = document.querySelector('#quantity');
  const quantityBtns = document.querySelectorAll('.product__quantity button');
  
  if (quantityInput && quantityBtns.length > 0) {
    quantityBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        let currentQty = parseInt(quantityInput.value, 10);
        
        if (btn.querySelector('path[d="M20 12H4"]')) {
          // Minus button
          if (currentQty > 1) {
            quantityInput.value = currentQty - 1;
          }
        } else {
          // Plus button
          quantityInput.value = currentQty + 1;
        }
        
        // Dispatch change event to update any dependent code
        quantityInput.dispatchEvent(new Event('change'));
      });
    });
  }
}

function initializeAddToCart() {
  // Handle add to cart functionality
  const addToCartBtn = document.querySelector('.product__info button[type="button"]');
  
  if (addToCartBtn) {
    addToCartBtn.addEventListener('click', () => {
      // Show loading state
      const originalText = addToCartBtn.innerHTML;
      addToCartBtn.innerHTML = 'Adding...';
      
      // Function to restore button state
      const restoreButton = () => {
        setTimeout(() => {
          addToCartBtn.innerHTML = originalText;
        }, 1000);
      };
      
      // The actual add to cart logic is handled by Alpine.js in the product template
      // This is just for additional functionality if needed
      
      // We'll listen for the cart:updated event to restore the button
      window.addEventListener('cart:updated', restoreButton, { once: true });
      
      // Fallback in case the event doesn't fire
      setTimeout(() => {
        restoreButton();
        window.removeEventListener('cart:updated', restoreButton);
      }, 3000);
    });
  }
} 