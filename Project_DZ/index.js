/// Получаем элементы
const title = document.getElementById('title');
const nameInput = document.getElementById('name');
const hello = document.getElementById('hello');
const btn = document.getElementById('btn');
const status = document.getElementById('status');
const countries = document.getElementById('countries');
const count = document.getElementById('count');

// Создаём контейнер под “таблицу”
const resultContainer = document.createElement('div');
document.body.appendChild(resultContainer);
resultContainer.style.marginTop = '20px';

// Функция для перевода страны на русский
function getCountryName(countryValue) {
    switch (countryValue) {
        case "Japan": return "Япония";
        case "Sweden": return "Швеция";
        case "Georgia": return "Грузия";
        case "Korea": return "Корея";
        default: return countryValue;
    }
}

// Функция для склонения слова "билет"
function getTicketWord(n) {
    if (n % 10 === 1 && n % 100 !== 11) return "билет";
    if ([2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100)) return "билета";
    return "билетов";
}

// Обработчик ввода имени
nameInput.addEventListener('input', function () {
    hello.textContent = "Привет, " + nameInput.value + "!";
});

// Обработчик клика
btn.addEventListener('click', function () {
    const name = nameInput.value.trim();
    const country = countries.value;
    const ticketCount = parseInt(count.value);

    if (!name || isNaN(ticketCount) || ticketCount <= 0) {
        alert("Пожалуйста, заполните все поля корректно.");
        status.textContent = 'Заполните все поля!';
        status.style.color = 'red';
        return;
    }

    const countryName = getCountryName(country);
    const ticketWord = getTicketWord(ticketCount);

    // Обновляем статус
    status.textContent = `Вы купили ${ticketCount} ${ticketWord} в ${countryName}.`;
    status.style.color = 'green';

    // Очистить предыдущие результаты
    resultContainer.innerHTML = '';

    // Вывод в виде "таблицы" (без <table>)
    const rowStyle = `
        display: flex;
        justify-content: center;
        gap: 20px;
        padding: 10px;
        border: 1px solid #ccc;
        background: #fff;
        max-width: 400px;
        margin: 0 auto;
        border-radius: 8px;
    `;

    const row = document.createElement('div');
    row.style = rowStyle;

    const cell1 = document.createElement('div');
    cell1.textContent = `Имя: ${name}`;

    const cell2 = document.createElement('div');
    cell2.textContent = `Страна: ${countryName}`;

    const cell3 = document.createElement('div');
    cell3.textContent = `Билеты: ${ticketCount} ${ticketWord}`;

    row.appendChild(cell1);
    row.appendChild(cell2);
    row.appendChild(cell3);

    resultContainer.appendChild(row);
});

// Наведение мыши
btn.addEventListener("mouseover", function () {
    status.textContent = 'Вы готовы купить билет?';
    status.style.color = '#8dc63f';
});

// Двойной клик
btn.addEventListener('dblclick', function () {
    status.textContent = 'Вы купили VIP-билет!';
    status.style.color = '#BA55D3';
});