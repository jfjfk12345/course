// reviews.js - управление отзывами

function getReviews() {
    const reviews = localStorage.getItem('reviews');
    return reviews ? JSON.parse(reviews) : [];
}

function saveReview(review) {
    const reviews = getReviews();
    review.id = Date.now();
    review.date = new Date().toLocaleDateString('ru-RU');
    reviews.unshift(review);
    localStorage.setItem('reviews', JSON.stringify(reviews));
    return review;
}

function deleteReview(id) {
    const reviews = getReviews();
    const filteredReviews = reviews.filter(review => review.id !== id);
    localStorage.setItem('reviews', JSON.stringify(filteredReviews));
    renderReviews();
}

function renderReviews() {
    const reviews = getReviews();
    const reviewsList = document.getElementById('reviews-list');
    
    if (!reviewsList) return;
    
    if (reviews.length === 0) {
        reviewsList.innerHTML = '<p style="text-align: center; color: #999; padding: 2rem;">Отзывов пока нет. Будьте первым!</p>';
        return;
    }
    
    reviewsList.innerHTML = reviews.map(review => `
        <div class="review-item">
            <div class="review-header">
                <div>
                    <div class="review-name">${escape(review.name)}</div>
                    <div class="review-date">${review.date}</div>
                </div>
                <div class="review-actions">
                    <div class="review-rating">${'⭐'.repeat(review.rating)}</div>
                    <button class="review-delete-btn" onclick="deleteReview(${review.id})" title="Удалить отзыв">✕</button>
                </div>
            </div>
            <div class="review-text">${escape(review.text)}</div>
        </div>
    `).join('');
}

function initReviewForm() {
    const form = document.getElementById('review-form');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('reviewer-name').value.trim();
        const rating = document.getElementById('reviewer-rating').value;
        const text = document.getElementById('reviewer-text').value.trim();
        
        if (!name || !rating || !text) {
            alert('Пожалуйста, заполните все поля!');
            return;
        }
        
        const review = {
            name: name,
            rating: parseInt(rating),
            text: text
        };
        
        saveReview(review);
        renderReviews();
        form.reset();
        alert('Спасибо за ваш отзыв!');
    });
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    renderReviews();
    initReviewForm();
});

// Функция для экранирования HTML
function escape(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
