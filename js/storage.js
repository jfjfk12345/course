// storage.js - функции для работы с localStorage

function getData(key) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
}

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

// Инициализация тестовых данных, если localStorage пуст
function initializeData() {
    if (getData('products').length === 0) {
        const sampleProducts = [
            // Электроника
            { id: 1, name: 'Ноутбук ASUS', price: 350000, category: 'Электроника', description: 'Мощный ноутбук для работы' },
            { id: 2, name: 'Смартфон iPhone 14', price: 350000, category: 'Электроника', description: 'Флагманский смартфон' },
            { id: 3, name: 'Наушники Sony', price: 75000, category: 'Электроника', description: 'Беспроводные наушники' },
            { id: 4, name: 'Планшет iPad', price: 225000, category: 'Электроника', description: 'Портативный планшет' },
            { id: 5, name: 'Смарт-часы', price: 120000, category: 'Электроника', description: 'Часы с отслеживанием' },

            // Одежда
            { id: 6, name: 'Футболка мужская', price: 1500, category: 'Одежда', description: 'Удобная хлопковая футболка' },
            { id: 7, name: 'Джинсы синие', price: 3500, category: 'Одежда', description: 'Классические джинсы' },
            { id: 8, name: 'Куртка зимняя', price: 8000, category: 'Одежда', description: 'Теплая зимняя куртка' },
            { id: 9, name: 'Свитер хаки', price: 15000, category: 'Одежда', description: 'Теплый удобный свитер' },
            { id: 10, name: 'Платье черное', price: 4000, category: 'Одежда', description: 'Элегантное платье' },

            // Книги
            { id: 11, name: 'Война и мир', price: 5000, category: 'Книги', description: 'Классический роман Толстого' },
            { id: 12, name: 'Мастер и Маргарита', price: 3650, category: 'Книги', description: 'Шедевр Булгакова' },
            { id: 13, name: 'Преступление и наказание', price: 2750, category: 'Книги', description: 'Психологический роман' },
            { id: 14, name: 'Муму', price: 2450, category: 'Книги', description: 'Рассказ Тургенева' },
            { id: 15, name: 'Евгений Онегин', price: 2500, category: 'Книги', description: 'Роман в стихах' },

            // Дом и интерьер
            { id: 16, name: 'Подушка 50x50', price: 1200, category: 'Дом', description: 'Мягкая подушка для дивана' },
            { id: 17, name: 'Коврик персидский', price: 5000, category: 'Дом', description: 'Красивый восточный коврик' },
            { id: 18, name: 'Люстра хрустальная', price: 35000, category: 'Дом', description: 'Элегантная люстра' },
            { id: 19, name: 'Стол письменный', price: 120000, category: 'Дом', description: 'Деревянный офисный стол' },
            { id: 20, name: 'Кресло удобное', price: 85000, category: 'Дом', description: 'Эргономичное кресло' },

            // Спорт
            { id: 21, name: 'Кроссовки Nike', price: 35000, category: 'Спорт', description: 'Спортивные кроссовки' },
            { id: 22, name: 'йога мат', price: 2500, category: 'Спорт', description: 'Мат для йоги' },
            { id: 23, name: 'Гантели 5кг', price: 1800, category: 'Спорт', description: 'Пара гантель' }
        ];
        saveData('products', sampleProducts);
    }
    if (getData('cart').length === 0) {
        saveData('cart', []);
    }
}