/* Fixed + improved products script */
(function () {
  // Mobile menu toggle (matches IDs in HTML)
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
  }

  // Helper: fetch with timeout
  async function fetchWithTimeout(url, options = {}, timeout = 10000) {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), timeout);
    options.signal = controller.signal;
    try {
      const res = await fetch(url, options);
      clearTimeout(id);
      return res;
    } catch (err) {
      clearTimeout(id);
      throw err;
    }
  }

  // Fetch products from API with robust error handling and fallback
  async function fetchProducts() {
    const apiUrl = 'https://api.escuelajs.co/api/v1/products?offset=0&limit=20';
    const featuredContainer = document.getElementById('featured-products');
    const productsContainer = document.getElementById('products-container');

    if (featuredContainer) featuredContainer.innerHTML = '<div class="loading-spinner"></div>';
    if (productsContainer) productsContainer.innerHTML = '<div class="loading-spinner"></div>';

    try {
      const response = await fetchWithTimeout(apiUrl, {}, 10000);
      if (!response.ok) throw new Error(`API error: ${response.status} ${response.statusText}`);
      const products = await response.json();
      if (!Array.isArray(products) || products.length === 0) throw new Error('Empty product list');

      renderProducts(products, featuredContainer, productsContainer);
    } catch (err) {
      // Likely network / CORS / API outage — log and show fallback
      console.error('Error fetching products:', err);

      // insert small banner to inform user
      const existingNotice = document.getElementById('api-fallback-notice');
      if (!existingNotice) {
        const notice = document.createElement('div');
        notice.id = 'api-fallback-notice';
        notice.className = 'container mx-auto px-4 py-3 text-center text-yellow-600';
        notice.innerText = 'Could not load products from the API — showing demo products.';
        const hero = document.querySelector('section.hero-section');
        if (hero && hero.parentNode) hero.parentNode.insertBefore(notice, hero.nextSibling);
      }

      const fallback = getFallbackProducts();
      renderProducts(fallback, featuredContainer, productsContainer);
    }
  }

  // Render helper
  function renderProducts(products, featuredContainer, productsContainer) {
    if (featuredContainer) {
      featuredContainer.innerHTML = '';
      products.slice(0, 4).forEach(product => {
        featuredContainer.insertAdjacentHTML('beforeend', createProductCard(product));
      });
    }

    if (productsContainer) {
      productsContainer.innerHTML = '';
      products.forEach(product => {
        productsContainer.insertAdjacentHTML('beforeend', createProductCard(product));
      });
    }
  }

  // Fallback demo products (used when API fails)
  function getFallbackProducts() {
    return [
      { id: 'demo-1', title: 'Demo Headphones', price: 125, description: 'Premium demo headphones with rich bass.', images: ['https://via.placeholder.com/400x300?text=Headphones'] },
      { id: 'demo-2', title: 'Demo Smart Watch', price: 89, description: 'Stylish smartwatch with health tracking.', images: ['https://via.placeholder.com/400x300?text=Watch'] },
      { id: 'demo-3', title: 'Everyday Socks', price: 9, description: 'Comfortable socks for daily wear.', images: ['https://via.placeholder.com/400x300?text=Socks'] },
      { id: 'demo-4', title: 'Wireless Mouse', price: 29, description: 'Ergonomic wireless mouse with long battery life.', images: ['https://via.placeholder.com/400x300?text=Mouse'] },
      { id: 'demo-5', title: 'Minimal Backpack', price: 59, description: 'Lightweight backpack for commute and travel.', images: ['https://via.placeholder.com/400x300?text=Backpack'] },
      { id: 'demo-6', title: 'Portable Charger', price: 39, description: 'Fast charging portable power bank.', images: ['https://via.placeholder.com/400x300?text=Charger'] }
    ];
  }

  // Create product card HTML (safe access + proper Tailwind classes)
  function createProductCard(product) {
    const img = (product && product.images && product.images[0]) ? product.images[0] : 'https://via.placeholder.com/400x300?text=Product';
    const title = product && product.title ? escapeHtml(product.title) : 'Untitled';
    const desc = product && product.description ? escapeHtml(product.description) : '';
    const priceNum = (product && typeof product.price !== 'undefined') ? Number(product.price) : 0;
    const price = priceNum.toFixed(2);
    const originalPriceNum = (product && typeof product.originalPrice !== 'undefined') ? Number(product.originalPrice) : null;
    const originalPrice = originalPriceNum ? originalPriceNum.toFixed(2) : null;
    const ratingVal = product && product.rating && typeof product.rating.rate === 'number' ? Math.min(Math.max(product.rating.rate, 0), 5) : null;
    const ratingCount = product && product.rating && typeof product.rating.count === 'number' ? product.rating.count : null;

    // build star string (simple, lightweight)
    let starsHtml = '';
    if (ratingVal !== null) {
      const filled = Math.round(ratingVal);
      const empty = 5 - filled;
      starsHtml = '<span class="text-yellow-400 text-sm mr-2">' + '★'.repeat(filled) + '<span class="text-gray-300">' + '★'.repeat(empty) + '</span></span>';
      if (ratingCount) starsHtml += `<span class="text-xs text-gray-500">(${ratingCount})</span>`;
    }

    // badge: sale when originalPrice exists and is greater than price, otherwise New
    const isOnSale = originalPriceNum && originalPriceNum > priceNum;
    const badge = isOnSale
      ? `<span class="absolute top-3 left-3 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded-md">Sale</span>`
      : `<span class="absolute top-3 left-3 bg-accent text-white text-xs font-semibold px-2 py-1 rounded-md">New</span>`;

    return `
      <div class="product-card group bg-white rounded-xl shadow-md overflow-hidden transition transform hover:-translate-y-1 hover:shadow-xl">
        <div class="relative overflow-hidden">
          ${badge}
          <img src="${img}" alt="${title}" class="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-105" />
          <div class="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3">
            <button class="bg-white/90 text-gray-800 text-sm px-3 py-1 rounded-md hover:bg-white shadow-sm">Quick View</button>
            <div class="flex gap-2">
              <button class="bg-white/90 text-gray-800 p-2 rounded-md hover:bg-white shadow-sm" aria-label="Add to wishlist">
                ♥
              </button>
              <button class="bg-white/90 text-gray-800 p-2 rounded-md hover:bg-white shadow-sm" aria-label="Compare">
                ⇄
              </button>
            </div>
          </div>
        </div>

        <div class="p-4">
          <h3 class="font-semibold text-gray-800 text-md mb-1 truncate" title="${title}">${title}</h3>
          <p class="text-gray-500 text-sm mb-3 line-clamp-2">${desc}</p>

          <div class="flex items-center justify-between">
            <div>
              <div class="flex items-center">${starsHtml}</div>
              <div class="flex items-baseline gap-3 mt-2">
                <span class="text-lg font-bold text-gray-900">$${price}</span>
                ${isOnSale ? `<span class="text-sm text-gray-400 line-through">$${originalPrice}</span>` : ''}
              </div>
            </div>

            <div class="flex flex-col items-end gap-2">
              <button class="add-to-cart-btn bg-primary-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-primary-700 transition-shadow shadow" data-product-id="${product && product.id ? product.id : ''}">
                <svg xmlns="http://www.w3.org/2000/svg" class="inline-block w-4 h-4 mr-1 -mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 7h12l-2-7M9 21a1 1 0 100-2 1 1 0 000 2zm6 0a1 1 0 100-2 1 1 0 000 2z"/></svg>
                Add
              </button>
              <a href="#" class="text-xs text-gray-500 hover:text-gray-700">View details →</a>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // small sanitizer for text used in attributes/HTML
  function escapeHtml(str) {
    return String(str)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  // Initialize
  document.addEventListener('DOMContentLoaded', () => {
    fetchProducts();

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (!targetId || targetId === '#') return;
        e.preventDefault();
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth' });
          if (mobileMenu) mobileMenu.classList.add('hidden');
        }
      });
    });
  });
})();
