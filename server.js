const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.static('public'));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/challenge1', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'challenge1.html'));
});

app.get('/challenge2', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'challenge2.html'));
});

app.get('/challenge3', (req, res) => {
  const isAdmin = req.cookies?.admin === 'true';

  res.sendFile(path.join(__dirname, 'public', 'challenge3.html'));
});

app.get('/flag3', (req, res) => {
  const isAdmin = req.cookies?.admin === 'true';

  if (isAdmin) {
    res.json({ flag: 'CTF{cookies_are_meant_to_be_eaten_not_trusted}' });
  } else {
    res.json({ error: 'Access denied. Admins only!' });
  }
});

app.get('/challenge4', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'challenge4.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 CTF running at http://localhost:${PORT}`);
  console.log('Good luck! You\'ll need it.');
});
