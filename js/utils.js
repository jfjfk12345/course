// utils.js - вспомогательные функции

function updateCartCount() {
    const cart = getData('cart');
    const count = cart.length;
    document.getElementById('cart-count').textContent = count;
}

function getUniqueCategories(products) {
    const categories = products.map(product => product.category);
    return [...new Set(categories)];
}

function renderProductCard(product) {
    const placeholderImg = 'data:image/svg+xml;base64,...';

    const imageMap = {
        1: 'https://static.shop.kz/upload/iblock/f61/y6dauhegt3gagy50gky07nqsoa374zq0/187362o200.jpg',
        2: 'https://static.shop.kz/upload/iblock/21d/or5e2vfo1yu39w25njx18mfijo011cyf/170867x1.JPG',
        3: 'https://static.shop.kz/upload/iblock/8f5/82tlfgz3agtf0bwhxxukxyfzfbitcm5y/184066n200.jpg',
        4: 'https://static.shop.kz/upload/iblock/7ed/64rfjrg0k1zmod72uho95vq31ps8emdr/164929_01.jpg',
        5: 'https://static.shop.kz/upload/iblock/ed9/562n1o6nj4efoq8wwbrlj3qhaf4z5gzu/181832n200.jpg',
        6: 'https://resources.cdn-kaspi.kz/img/m/p/p7e/p06/6262536.jpg?format=preview-large',
        7: 'https://resources.cdn-kaspi.kz/img/m/p/pfc/pf1/90485582.bin?format=preview-large',
        8: 'https://resources.cdn-kaspi.kz/img/m/p/h66/h2e/84637017866270.jpg?format=preview-large',
        9: 'https://resources.cdn-kaspi.kz/img/m/p/pa8/p07/89200824.jpeg?format=preview-large',
        10: 'https://resources.cdn-kaspi.kz/img/m/p/pba/p66/81919493.jpeg?format=preview-large',
        11: 'https://resources.cdn-kaspi.kz/img/m/p/ha0/hd7/63780426743838.jpg?format=preview-large',
        12: 'https://resources.cdn-kaspi.kz/img/m/p/hb6/hc4/85061388632094.jpg?format=preview-large',
        13: 'https://resources.cdn-kaspi.kz/img/m/p/pcd/p36/74828425.jpg?format=preview-large',
        14: 'https://resources.cdn-kaspi.kz/img/m/p/hc4/h56/64200698069022.jpg?format=preview-large',
        15: 'https://resources.cdn-kaspi.kz/img/m/p/pfb/pb5/84984620.jpg?format=preview-large',
        16: 'https://resources.cdn-kaspi.kz/img/m/p/hbe/he1/87340400803870.png?format=preview-large',
        17: 'https://resources.cdn-kaspi.kz/img/m/p/p31/p04/94906847.jpg?format=preview-large',
        18: 'https://resources.cdn-kaspi.kz/img/m/p/p25/p81/37575066.jpg?format=preview-large',
        19: 'https://resources.cdn-kaspi.kz/img/m/p/h5b/h7c/85119645319198.jpg?format=preview-large',
        20: 'https://resources.cdn-kaspi.kz/img/m/p/p07/pcf/112689077.png?format=preview-large',
        21: 'https://resources.cdn-kaspi.kz/img/m/p/p2c/p17/101371883.jpg?format=preview-large',
        22: 'https://resources.cdn-kaspi.kz/img/m/p/hba/he0/64360842035230.jpg?format=preview-large',
        23: 'https://resources.cdn-kaspi.kz/img/m/p/p5d/pae/32851725.jpg?format=preview-large',
        24: 'https://resources.cdn-kaspi.kz/img/m/p/p8f/p03/51039203.jpeg?format=preview-large',
    };

    const imgSrc = imageMap[product.id] || product.image || placeholderImg;

    return `
        <div class="product-card">
            <a class="product-link" href="product.html?id=${product.id}">
                <img src="${imgSrc}" alt="${product.name}">
            </a>
            <h3>${product.name}</h3>
            <p>Цена: ${product.price} тг.</p>
            <p>Категория: ${product.category}</p>
            <p>${product.description}</p>
            <button class="add-to-cart-btn" data-id="${product.id}">
                Добавить в корзину
            </button>
        </div>
    `;
}

function renderCartItem(product) {
    return `
        <div class="cart-item">
            <div>
                <h3>${product.name}</h3>
                <p>Цена: ${product.price} руб.</p>
            </div>
            <button class="remove-from-cart-btn" data-id="${product.id}">Удалить</button>
        </div>
    `;
}

function renderCatalogDropdown() {
    const products = getData('products');
    const categories = getUniqueCategories(products);
    const menu = document.getElementById('catalog-dropdown');
    if (!menu) return;
    menu.innerHTML = '';

    const allLink = document.createElement('a');
    allLink.href = '#';
    allLink.textContent = 'Все товары';
    allLink.dataset.category = '';
    menu.appendChild(allLink);

    categories.forEach(category => {
        const item = document.createElement('a');
        item.href = '#';
        item.textContent = category;
        item.dataset.category = category;
        menu.appendChild(item);
    });
}

function bindCatalogNavigation(onCategorySelected) {
    const menu = document.getElementById('catalog-dropdown');
    if (!menu) return;

    menu.addEventListener('click', function(e) {
        if (e.target && e.target.tagName === 'A') {
            e.preventDefault();
            const category = e.target.dataset.category || '';
            const minPriceInput = document.getElementById('price-min');
            const maxPriceInput = document.getElementById('price-max');
            const minPrice = minPriceInput ? parseFloat(minPriceInput.value) || 0 : 0;
            const maxPrice = maxPriceInput ? parseFloat(maxPriceInput.value) || Infinity : Infinity;

            if (document.getElementById('category-filter')) {
                document.getElementById('category-filter').value = category;
            }

            if (typeof onCategorySelected === 'function') {
                onCategorySelected(category, minPrice, maxPrice);
            }
        }
    });
}