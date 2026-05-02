const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/data', (req, res) => {
    res.json({
        power: Math.floor(Math.random() * (550 - 450) + 450) + " W",
        efficiency: Math.floor(Math.random() * (92 - 85) + 85) + "%",
        rpm: Math.floor(Math.random() * (650 - 580) + 580),
        status: "Active"
    });
});

app.listen(PORT, () => {
    console.log(`✅ Сервер запущен: http://localhost:${PORT}`);
});