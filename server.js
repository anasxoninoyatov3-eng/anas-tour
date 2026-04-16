const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'ratings.json');

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// ensure data file exists
if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, '[]', 'utf8');
}

app.post('/api/rate', (req, res) => {
    try {
        const { rating, message } = req.body || {};
        if (!rating || typeof rating !== 'number') {
            return res.status(400).json({ error: 'Invalid rating' });
        }
        const item = {
            rating,
            message: message || '',
            ts: new Date().toISOString()
        };
        const raw = fs.readFileSync(DATA_FILE, 'utf8');
        const arr = JSON.parse(raw || '[]');
        arr.push(item);
        fs.writeFileSync(DATA_FILE, JSON.stringify(arr, null, 2), 'utf8');
        return res.json({ ok: true });
    } catch (err) {
        console.error('Failed to save rating', err);
        return res.status(500).json({ error: 'Server error' });
    }
});

app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
});
