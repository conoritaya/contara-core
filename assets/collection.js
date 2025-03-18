// Collection page specific JavaScript

document.addEventListener('DOMContentLoaded', () => {
  // Initialize collection functionality
  initializeFilters();
  initializeSorting();
  initializeCollectionVideo();
});

function initializeFilters() {
  // Mobile filter toggle
  const filterToggle = document.querySelector('.collection__filter-toggle');
  const filterDrawer = document.querySelector('.collection__filters');
  
  if (filterToggle && filterDrawer) {
    filterToggle.addEventListener('click', () => {
      filterDrawer.classList.toggle('active');
      document.body.classList.toggle('filter-open');
    });
    
    // Close filter drawer button
    const closeFilterBtn = filterDrawer.querySelector('.close-filters');
    if (closeFilterBtn) {
      closeFilterBtn.addEventListener('click', () => {
        filterDrawer.classList.remove('active');
        document.body.classList.remove('filter-open');
      });
    }
  }
  
  // Handle filter groups (expand/collapse)
  const filterHeadings = document.querySelectorAll('.collection__filter-group-heading');
  
  if (filterHeadings.length > 0) {
    filterHeadings.forEach(heading => {
      heading.addEventListener('click', () => {
        const group = heading.closest('.collection__filter-group');
        if (group) {
          group.classList.toggle('open');
          
          const content = group.querySelector('.collection__filter-group-content');
          if (content) {
            if (group.classList.contains('open')) {
              content.style.maxHeight = content.scrollHeight + 'px';
            } else {
              content.style.maxHeight = '0';
            }
          }
        }
      });
    });
  }
  
  // Open the first filter group by default
  const firstFilterGroup = document.querySelector('.collection__filter-group');
  if (firstFilterGroup) {
    firstFilterGroup.classList.add('open');
    const content = firstFilterGroup.querySelector('.collection__filter-group-content');
    if (content) {
      content.style.maxHeight = content.scrollHeight + 'px';
    }
  }
}

function initializeSorting() {
  // Handle sorting change
  const sortSelect = document.querySelector('.collection__sort-select');
  
  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      const url = new URL(window.location.href);
      url.searchParams.set('sort_by', sortSelect.value);
      window.location.href = url.toString();
    });
  }
}

function initializeCollectionVideo() {
  // Initialize background video if present
  const backgroundVideo = document.querySelector('.collection-header video');
  
  if (backgroundVideo) {
    // Make sure video works properly
    backgroundVideo.play().catch(error => {
      console.log('Auto-play prevented:', error);
      
      // Add play button as fallback
      const videoContainer = backgroundVideo.parentElement;
      
      if (videoContainer) {
        const playButton = document.createElement('button');
        playButton.classList.add('video-play-button');
        playButton.innerHTML = '<span>Play</span>';
        videoContainer.appendChild(playButton);
        
        playButton.addEventListener('click', () => {
          backgroundVideo.play();
          playButton.style.display = 'none';
        });
      }
    });
  }
} 