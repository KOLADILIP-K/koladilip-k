const express = require('express');
const app = express();
const port = 3000;

// 🔥 MUST be here (top)
app.use(express.json());

app.get('/', (req, res) => {
  res.send('This is my first server');
});

app.get('/contact', (req, res) => {
  res.send('Have a nice day');
});

app.post('/data', (req, res) => {
  console.log('Headers:', req.headers);
  console.log('Body:', req.body);

  if (!req.body || Object.keys(req.body).length === 0) {
    return res.status(400).send('No data received');
  }

  res.json({
    message: 'Success',
    data: req.body
  });
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});