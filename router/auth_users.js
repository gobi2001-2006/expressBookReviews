const express = require('express');
const jwt = require('jsonwebtoken');
let { books, users } = require('./booksdb');
const router = express.Router();

// Register new user
router.post('/register', (req, res) => {
    const { username, password } = req.body;
    if (users.find(u => u.username === username)) {
        return res.status(400).send('User already exists');
    }
    users.push({ username, password });
    res.send('User registered successfully');
});

// Login
router.post('/login', (req, res) => {
    const { username, password } = req.body;
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
        const token = jwt.sign({ username }, 'secretKey', { expiresIn: '1h' });
        res.send({ message: 'Login successful', token });
    } else {
        res.status(401).send('Invalid credentials');
    }
});

// Add/Modify review (protected)
router.post('/review/:isbn', (req, res) => {
    const token = req.headers['authorization'];
    if (!token) return res.status(403).send("Token required");
    try {
        const decoded = jwt.verify(token, 'secretKey');
        const { isbn } = req.params;
        const { review } = req.body;
        books[isbn].reviews[decoded.username] = review;
        res.send(books[isbn]);
    } catch (err) {
        res.status(401).send("Invalid token");
    }
});

// Delete review (protected)
router.delete('/review/:isbn', (req, res) => {
    const token = req.headers['authorization'];
    if (!token) return res.status(403).send("Token required");
    try {
        const decoded = jwt.verify(token, 'secretKey');
        const { isbn } = req.params;
        delete books[isbn].reviews[decoded.username];
        res.send(books[isbn]);
    } catch (err) {
        res.status(401).send("Invalid token");
    }
});

module.exports = router;
