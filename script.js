// 1. Инициализация анимаций появления (AOS)
AOS.init({ 
    duration: 1000, 
    once: true 
});

// 2. Функция для плавной анимации цифр (счетчик)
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

// Хранилище для предыдущих значений (чтобы анимация шла от старого к новому)
let oldData = { power: 0, efficiency: 0, rpm: 0 };

// 3. Основная функция обновления статистики (Имитация сервера)
function updateStats() {
    // Вместо fetch('/api/data'), который выдавал 404, создаем объект с данными здесь
    const data = {
        power: Math.floor(Math.random() * (540 - 420) + 420),    // Рандом от 420 до 540 W
        efficiency: Math.floor(Math.random() * (99 - 93) + 93), // Рандом от 93% до 99%
        rpm: Math.floor(Math.random() * (3150 - 2750) + 2750), // Рандом от 2750 до 3150
        status: "Online"
    };

    // Запускаем анимацию для текстовых блоков
    animateValue('power', oldData.power, data.power, 1000, " W");
    animateValue('efficiency', oldData.efficiency, data.efficiency, 1000, "%");
    animateValue('rpm', oldData.rpm, data.rpm, 1000, "");

    // 4. Визуальное обновление полосок прогресса (progress bars)
    // Мы ищем элементы по ID, которые я добавил в HTML (fill-power, fill-eff, fill-rpm)
    const powerBar = document.getElementById('fill-power');
    const effBar = document.getElementById('fill-eff');
    const rpmBar = document.getElementById('fill-rpm');

    if (powerBar) powerBar.style.width = (data.power / 600 * 100) + "%";
    if (effBar) effBar.style.width = data.efficiency + "%";
    if (rpmBar) rpmBar.style.width = (data.rpm / 4000 * 100) + "%";

    // Обновляем текстовый статус
    const statusEl = document.getElementById('status');
    if (statusEl) statusEl.innerText = data.status;

    // Сохраняем текущие цифры как "старые" для следующего цикла
    oldData = { 
        power: data.power, 
        efficiency: data.efficiency, 
        rpm: data.rpm 
    };
}

// 5. Запуск циклов
// Обновляем данные каждые 3 секунды
setInterval(updateStats, 3000);

// Самый первый запуск при загрузке страницы
window.addEventListener('DOMContentLoaded', () => {
    updateStats();
});
