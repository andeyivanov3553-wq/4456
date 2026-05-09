// Инициализация массива чисел
const numbers = [34, 7, 23, 32, 5, 62, 32, 2, 8, 15];

// Функция для обновления отображения чисел
function update() {
    const numbersContainer = document.getElementById('numbers-container');
    numbersContainer.innerHTML = ''; // Очищаем контейнер
    
    // Создаем элементы для каждого числа
    numbers.forEach(number => {
        const numberItem = document.createElement('div');
        numberItem.classList.add('number-item');
        numberItem.textContent = number;
        numbersContainer.appendChild(numberItem);
    });
}

// Функция сортировки по возрастанию
function sortAscending() {
    numbers.sort((a, b) => a - b);
    update();
}

// Функция сортировки по убыванию
function sortDescending() {
    numbers.sort((a, b) => b - a);
    update();
}

// Привязка обработчиков событий к кнопкам
document.querySelector('.asc-btn').addEventListener('click', sortAscending);
document.querySelector('.desc-btn').addEventListener('click', sortDescending);

// Первоначальное отображение чисел
update();