// Mobile menu functionality
const mobileMenuButton = document.getElementById('mobileMenuBtn') || document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobileMenu') || document.getElementById('mobile-menu');

function toggleMobileMenu() {
    if (!mobileMenu) return;
    const isHidden = mobileMenu.classList.toggle('hidden');
    // keep aria-expanded in sync if button exists
    if (mobileMenuButton) {
        mobileMenuButton.setAttribute('aria-expanded', String(!isHidden));
    }
}

if (mobileMenuButton) {
    mobileMenuButton.addEventListener('click', toggleMobileMenu);
}

// Optional: close mobile menu when a link inside it is clicked
if (mobileMenu) {
    mobileMenu.addEventListener('click', (e) => {
        const target = e.target.closest('a');
        if (target) {
            mobileMenu.classList.add('hidden');
            if (mobileMenuButton) mobileMenuButton.setAttribute('aria-expanded', 'false');
        }
    });
}

// simple handlers for login buttons if present
const loginBtn = document.getElementById('loginBtn');
const loginBtnMobile = document.getElementById('loginBtnMobile');
if (loginBtn) loginBtn.addEventListener('click', () => console.log('Login button clicked'));
if (loginBtnMobile) loginBtnMobile.addEventListener('click', () => console.log('Mobile login button clicked'));

// Fetch products from API with CORS proxy
async function fetchProducts() {
    try {
        // Display featured products (first 4)
        const featuredContainer = document.getElementById('featured-products');
        featuredContainer.innerHTML = '';
        
        // `products` may come from an API; if not present, throw to use fallback
        if (typeof products === 'undefined' || !Array.isArray(products)) {
            throw new Error('products not available');
        }
        
        products.slice(0, 4).forEach(product => {
            featuredContainer.innerHTML += createProductCard(product);
        });
        
    } catch (error) {
        console.error('Error fetching products:', error);
        const fp = document.getElementById('featured-products');
        if (fp) fp.innerHTML = '<p class="text-center text-gray-600">Failed to load products. Please try again later.</p>';
        
        // Display sample products as fallback
        displaySampleProducts();
    }
}

// Fallback function to display sample products if API fails
function displaySampleProducts() {
    const sampleProducts = [
        {
            title: "Leather bow sandals",
            description: "Premium quality leather sandals with a stylish bow.",
            price: 1200.99,
            images: ["https://www.prada.com/content/dam/pradabkg_products/1/1X1/1X196O/V69F0K74/1X196O_V69_F0K74_F_D085_SLT.jpg/_jcr_content/renditions/cq5dam.web.hebebed.1000.1000.jpg"]
        },
        {
            title: "Speedy Bandoulière 25 Mon Monogram",
            description: "Comfortable and stylish bag perfect for any occasion.",
            price: 2300.00,
            images: ["https://us.louisvuitton.com/images/is/threekit-image/MH63AWKM_front_view.png?wid=1090&hei=1090"]
        },
        {
            title: "Cashmere Blend Gaston Jacket",
            description: "High-quality cashmere jacket with a stylish design.",
            price: 3750.00,
            images: ["https://us.louisvuitton.com/images/is/image/lv/1/PP_VP_L/louis-vuitton-cashmere-blend-gaston-jacket--HUFJ3EVVH908_PM2_Front%20view.png?wid=1090&hei=1090"]
        },
        {
            title: "Cult Gaia",
            description: "floral-applique mock-neck sweater.",
            price: 670.00,
            images: ["https://cdn-images.farfetch-contents.com/31/70/48/44/31704844_61423630_1000.jpg"]
        }
    ];
    
    const featuredContainer = document.getElementById('featured-products');
    if (!featuredContainer) return;
    featuredContainer.innerHTML = '';
    
    sampleProducts.forEach(product => {
        featuredContainer.innerHTML += createProductCard(product);
    });
}

// Create product card HTML
function createProductCard(product) {
    const imageUrl = product.images && product.images.length > 0 && product.images[0] !== ""
        ? product.images[0]
        : 'https://via.placeholder.com/900x600?text=No+Image';
    const price = Number(product.price) || 0;
    const priceText = price.toLocaleString(undefined, { style: 'currency', currency: 'USD' });
    const title = product.title || 'Untitled Product';
    const desc = product.description ? product.description : 'No description available';

    return `
        <article class="group bg-white rounded-2xl shadow-lg overflow-hidden transform transition hover:-translate-y-1 hover:shadow-2xl">
          <div class="relative">
            <img src="${imageUrl}" alt="${title}" class="w-full h-72 md:h-80 lg:h-96 object-cover">
            <span class="absolute left-3 top-3 inline-flex items-center gap-2 bg-gradient-to-r from-primary-600 to-primary-800 text-white text-sm font-semibold px-3 py-1 rounded-full">
              <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14M12 5l7 7-7 7"/></svg>
              New
            </span>

            <div class="absolute right-3 top-3 opacity-0 group-hover:opacity-100 transition-opacity">
              <button aria-label="Add to wishlist" class="bg-white/90 hover:bg-white px-3 py-1.5 rounded-full shadow text-red-500">
                <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7-4.434-9-7.5C-1 9.5 5 2 12 7c7-5 13 2.5 9 6.5-2 3.066-9 7.5-9 7.5z"/></svg>
              </button>
            </div>

            <div class="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-between">
              <div class="text-white font-extrabold text-2xl">${priceText}</div>
              <button class="inline-flex items-center gap-3 bg-primary-600 hover:bg-primary-700 text-white text-base font-semibold px-5 py-3 rounded-xl shadow-lg transform transition hover:-translate-y-0.5">
                <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-2 4h14"/></svg>
                Add to Cart
              </button>
            </div>
          </div>

          <div class="p-5">
            <h3 class="text-gray-900 font-semibold text-xl truncate">${title}</h3>
            <p class="mt-3 text-sm text-gray-600 line-clamp-2">${desc}</p>

            <div class="mt-5 flex items-center justify-between">
              <div class="flex items-center gap-3">
                <div class="text-yellow-400 flex items-center gap-1">
                  <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .587l3.668 7.431L23.4 9.75l-5.7 5.56L19.8 24 12 20.013 4.2 24l1.997-8.69L.5 9.75l7.732-1.732z"/></svg>
                  <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .587l3.668 7.431L23.4 9.75l-5.7 5.56L19.8 24 12 20.013 4.2 24l1.997-8.69L.5 9.75l7.732-1.732z"/></svg>
                  <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .587l3.668 7.431L23.4 9.75l-5.7 5.56L19.8 24 12 20.013 4.2 24l1.997-8.69L.5 9.75l7.732-1.732z"/></svg>
                </div>
                <span class="text-sm text-gray-500">4.8 •</span>
                <span class="text-sm text-gray-400">120 reviews</span>
              </div>

              <button class="hidden sm:inline-flex items-center gap-2 border border-gray-200 px-4 py-2 rounded-lg text-sm hover:bg-gray-50 transition">
                View
              </button>
            </div>
          </div>
        </article>
    `;
}

// Initialize the page after DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Fetch products
    fetchProducts();
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (mobileMenu) mobileMenu.classList.add('hidden');
                if (mobileMenuButton) mobileMenuButton.setAttribute('aria-expanded', 'false');
            }
        });
});    
});