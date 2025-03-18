// Contara Core analytics functionality

(function() {
  // Simple analytics tracker
  class ContaraAnalytics {
    constructor() {
      this.initialized = false;
      this.init();
    }
    
    init() {
      if (this.initialized) return;
      
      // Initialize analytics
      this.bindEvents();
      this.trackPageView();
      
      this.initialized = true;
      console.log('Contara Analytics initialized');
    }
    
    bindEvents() {
      // Track product views
      document.querySelectorAll('.product-card a').forEach(link => {
        link.addEventListener('click', this.trackProductClick.bind(this));
      });
      
      // Track add to cart events
      window.addEventListener('cart:updated', this.trackAddToCart.bind(this));
      
      // Track collection views
      if (window.location.pathname.includes('/collections/')) {
        this.trackCollectionView();
      }
      
      // Track product views
      if (window.location.pathname.includes('/products/')) {
        this.trackProductView();
      }
    }
    
    trackPageView() {
      // Track page view
      const pageData = {
        page: window.location.pathname,
        referrer: document.referrer,
        timestamp: new Date().toISOString()
      };
      
      this.sendAnalytics('pageView', pageData);
    }
    
    trackProductClick(event) {
      // Get product data
      const productCard = event.currentTarget.closest('.product-card');
      if (!productCard) return;
      
      const productData = {
        productId: productCard.dataset.productId,
        productName: productCard.querySelector('.product-card__title')?.textContent,
        productPrice: productCard.querySelector('.product-card__price')?.textContent,
        timestamp: new Date().toISOString()
      };
      
      this.sendAnalytics('productClick', productData);
    }
    
    trackAddToCart(event) {
      // Get cart item data
      const cartData = {
        productId: event.detail?.item?.id,
        productName: event.detail?.item?.title,
        quantity: event.detail?.item?.quantity,
        price: event.detail?.item?.price,
        timestamp: new Date().toISOString()
      };
      
      this.sendAnalytics('addToCart', cartData);
    }
    
    trackCollectionView() {
      // Get collection data
      const collectionData = {
        collectionId: window.location.pathname.split('/collections/')[1]?.split('/')[0],
        timestamp: new Date().toISOString()
      };
      
      this.sendAnalytics('collectionView', collectionData);
    }
    
    trackProductView() {
      // Get product data from the page
      const productData = {
        productId: window.location.pathname.split('/products/')[1]?.split('/')[0],
        timestamp: new Date().toISOString()
      };
      
      this.sendAnalytics('productView', productData);
    }
    
    sendAnalytics(eventType, data) {
      // In a real implementation, this would send data to an analytics service
      console.log(`Analytics event: ${eventType}`, data);
      
      // Mock sending to a server
      if (window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
        // This is just a mock - in a real implementation you would send to your analytics endpoint
        // fetch('/analytics-endpoint', {
        //   method: 'POST',
        //   headers: {
        //     'Content-Type': 'application/json'
        //   },
        //   body: JSON.stringify({
        //     eventType,
        //     data,
        //     shop: window.Shopify?.shop
        //   })
        // });
      }
    }
  }
  
  // Initialize analytics if enabled
  if (window.theme && window.theme.settings && window.theme.settings.enable_analytics) {
    window.contaraAnalytics = new ContaraAnalytics();
  }
})(); 