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

async function updateStats() {
    try {
        const response = await fetch('/api/data');
        const data = await response.json();

        // Парсим числа (на случай если сервер прислал "450 W")
        const power = parseInt(data.power);
        const efficiency = parseInt(data.efficiency);
        const rpm = parseInt(data.rpm);

        // Анимируем
        animateValue('power', oldData.power, power, 1000, " W");
        animateValue('efficiency', oldData.efficiency, efficiency, 1000, "%");
        animateValue('rpm', oldData.rpm, rpm, 1000, "");

        document.getElementById('status').innerText = data.status;

        oldData = { power, efficiency, rpm };
    } catch (e) {
        console.log("Сервер не отвечает...");
    }
}

// Запускаем цикл
setInterval(updateStats, 3000);
updateStats();