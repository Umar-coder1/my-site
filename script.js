// Функция для анимации счетчиков цифр
function animateValue(id, start, end, duration, suffix = "") {
    const obj = document.getElementById(id);
    if (!obj) return;
    
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const current = Math.floor(progress * (end - start) + start);
        obj.innerHTML = current + suffix;
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

let oldData = { power: 0, efficiency: 0, rpm: 0 };

// Исправленная функция: теперь она имитирует работу сервера
async function updateStats() {
    try {
        // Мы создаем имитацию данных (Mock Data)
        // Это убирает ошибку 404, так как мы не делаем fetch к несуществующему API
        const mockData = {
            power: Math.floor(Math.random() * (550 - 400) + 400), // Случайное от 400 до 550
            efficiency: Math.floor(Math.random() * (98 - 92) + 92), // Случайное от 92 до 98
            rpm: Math.floor(Math.random() * (3200 - 2800) + 2800), // Случайное от 2800 до 3200
            status: "Online"
        };

        const data = mockData;

        // Парсим числа
        const power = parseInt(data.power);
        const efficiency = parseInt(data.efficiency);
        const rpm = parseInt(data.rpm);

        // Анимируем переход от старых значений к новым
        animateValue('power', oldData.power, power, 1000, " W");
        animateValue('efficiency', oldData.efficiency, efficiency, 1000, "%");
        animateValue('rpm', oldData.rpm, rpm, 1000, "");

        const statusObj = document.getElementById('status');
        if (statusObj) {
            statusObj.innerText = data.status;
        }

        // Сохраняем текущие данные как старые для следующей анимации
        oldData = { power, efficiency, rpm };

    } catch (e) {
        console.log("Ошибка обновления данных:", e);
    }
}

// Запускаем цикл (каждые 3 секунды данные будут меняться)
setInterval(updateStats, 3000);

// Первый запуск при загрузке страницы
document.addEventListener('DOMContentLoaded', updateStats);
