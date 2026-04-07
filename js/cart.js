// cart.js - логика страницы корзины

document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    renderCatalogDropdown();
    bindCatalogNavigation(function(category, minPrice, maxPrice) {
        window.location.href = 'index.html';
    });
    loadCart();
    document.getElementById('checkout-btn').addEventListener('click', handleCheckout);
    setupRemoveFromCart();
});

function loadCart() {
    const cart = getData('cart');
    const products = getData('products');
    const cartProducts = products.filter(product => cart.includes(product.id));
    const container = document.getElementById('cart-container');
    container.innerHTML = cartProducts.map(renderCartItem).join('');
    updateTotal(cartProducts);
}

function updateTotal(cartProducts) {
    const total = cartProducts.reduce((sum, product) => sum + product.price, 0);
    document.getElementById('total-price').textContent = total;
}

function setupRemoveFromCart() {
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('remove-from-cart-btn')) {
            const productId = parseInt(e.target.dataset.id);
            removeFromCart(productId);
        }
    });
}

function removeFromCart(productId) {
    const cart = getData('cart');
    const updatedCart = cart.filter(id => id !== productId);
    saveData('cart', updatedCart);
    loadCart();
    updateCartCount();
}

function handleCheckout() {
    if (getData('cart').length === 0) {
        alert('Корзина пуста!');
        return;
    }
    alert('Заказ оформлен! Спасибо за покупку.');
    saveData('cart', []);
    updateCartCount();
    loadCart();
}