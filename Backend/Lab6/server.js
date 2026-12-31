const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Serve static HTML files
app.use(express.static(path.join(__dirname, 'Public')));

// Home Page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'Public', 'home.html'));
});

// About Page
app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, 'Public', 'about.html'));
});

// Contact Page
app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, 'Public', 'contact.html'));
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});