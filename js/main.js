// main.js - логика главной страницы

document.addEventListener('DOMContentLoaded', function() {
    initializeData();
    updateCartCount();
    loadProducts();
    populateCategoryFilter();
    renderCatalogDropdown();
    initBannerSlider();
    setupFilters();
    setupAddToCart();
    bindCatalogNavigation(function(category, minPrice, maxPrice) {
        const products = getData('products').filter(product => {
            return (category === '' || product.category === category) &&
                   (product.price >= minPrice && product.price <= maxPrice);
        });
        loadProducts(products);
    });
});

function loadProducts(filteredProducts = null) {
    const products = filteredProducts || getData('products');
    const container = document.getElementById('products-container');
    container.innerHTML = products.map(renderProductCard).join('');
}

function populateCategoryFilter() {
    const products = getData('products');
    const categories = getUniqueCategories(products);
    const select = document.getElementById('category-filter');
    categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category;
        select.appendChild(option);
    });
}


function setupFilters() {
    document.getElementById('apply-filters').addEventListener('click', function() {
        const category = document.getElementById('category-filter').value;
        const minPrice = parseFloat(document.getElementById('price-min').value) || 0;
        const maxPrice = parseFloat(document.getElementById('price-max').value) || Infinity;

        const products = getData('products').filter(product => {
            return (category === '' || product.category === category) &&
                   (product.price >= minPrice && product.price <= maxPrice);
        });

        loadProducts(products);
    });
}

function setupAddToCart() {
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('add-to-cart-btn')) {
            const productId = parseInt(e.target.dataset.id);
            addToCart(productId);
        }
    });
}

function addToCart(productId) {
    const cart = getData('cart');
    if (!cart.includes(productId)) {
        cart.push(productId);
        saveData('cart', cart);
        updateCartCount();
        alert('Товар добавлен в корзину!');
    } else {
        alert('Товар уже в корзине!');
    }
}

function initBannerSlider() {
    const slidesContainer = document.getElementById('banner-slides');
    const prevBtn = document.querySelector('.banner-nav.prev');
    const nextBtn = document.querySelector('.banner-nav.next');

    if (!slidesContainer || !prevBtn || !nextBtn) return;

    const slides = slidesContainer.querySelectorAll('.slide');
    let currentSlide = 0;

    function updateSlide() {
        slidesContainer.style.transform = `translateX(-${currentSlide * 100}%)`;
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        updateSlide();
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        updateSlide();
    }

    nextBtn.addEventListener('click', () => {
        nextSlide();
        resetAutoSlide();
    });

    prevBtn.addEventListener('click', () => {
        prevSlide();
        resetAutoSlide();
    });

    // Автопереключение каждые 5 секунд
    let autoSlideInterval = setInterval(nextSlide, 5000);

    function resetAutoSlide() {
        clearInterval(autoSlideInterval);
        autoSlideInterval = setInterval(nextSlide, 5000);
    }

    // Инициализация
    updateSlide();
}