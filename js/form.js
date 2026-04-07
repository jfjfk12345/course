// form.js - логика страницы добавления товара

document.addEventListener('DOMContentLoaded', function() {
    initializeData();
    updateCartCount();
    renderCatalogDropdown();
    bindCatalogNavigation(function(category, minPrice, maxPrice) {
        // если сортировка применяется на страницах без каталога, просто переход на главную
        window.location.href = 'index.html';
    });

    document.getElementById('add-product-form').addEventListener('submit', handleFormSubmit);
    document.getElementById('cancel-btn').addEventListener('click', function() {
        window.location.href = 'index.html';
    });
});

function handleFormSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const price = parseFloat(document.getElementById('price').value);
    const category = document.getElementById('category').value.trim();
    const description = document.getElementById('description').value.trim();
    const image = document.getElementById('image').value.trim();
    if (!validateForm(name, price, category)) {
        return;
    }

    const newProduct = {
        id: Date.now(),
        name,
        price,
        category,
        description,
        image: image || undefined
    };

    const products = getData('products');
    products.push(newProduct);
    saveData('products', products);

    alert('Товар добавлен!');
    window.location.href = 'index.html';
}

function validateForm(name, price, category) {
    if (!name) {
        alert('Введите название товара');
        return false;
    }
    if (isNaN(price) || price <= 0) {
        alert('Введите корректную цену');
        return false;
    }
    if (!category) {
        alert('Введите категорию');
        return false;
    }
    return true;
}