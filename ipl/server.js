const express = require('express');
const app = express();
const playerRoutes = require('./routes/playerRoutes');
const playerController = require('./controllers/playerController');

const PORT = process.env.PORT || 3000;

// Middleware for parsing JSON
app.use(express.json());

// Routes
// 0. Root Route
app.get('/', (req, res) => {
    res.json({ message: 'Welcome to the SBIT Cricket Team API! 🏏 Access /players or /scoreboard' });
});

// 1. Player CRUD operations
app.use('/players', playerRoutes);

// 2. Scoreboard Route
app.get('/scoreboard', playerController.getScoreboard);

// Generic Error Handling Middleware (Catches errors passed to next(error))
app.use((err, req, res, next) => {
    console.error('Server error:', err.stack);
    res.status(500).json({ error: 'Something went wrong on the server!' });
});

// 404 Route Not Found
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found.' });
});

app.listen(PORT, () => {
    console.log(`🏏 SBIT Cricket Team API server is running on http://localhost:${PORT}`);
});
