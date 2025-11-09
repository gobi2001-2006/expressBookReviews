const express = require('express');
let { books } = require('./booksdb');
const router = express.Router();

// Get all books
router.get('/books', (req, res) => {
    res.send(books);
});

// Get book by ISBN
router.get('/books/isbn/:isbn', (req, res) => {
    const isbn = req.params.isbn;
    res.send(books[isbn] || "Book not found");
});

// Get books by Author
router.get('/books/author/:author', (req, res) => {
    const author = req.params.author;
    const filtered = Object.values(books).filter(b => b.author === author);
    res.send(filtered.length ? filtered : "No books found by this author");
});

// Get books by Title
router.get('/books/title/:title', (req, res) => {
    const title = req.params.title;
    const filtered = Object.values(books).filter(b => b.title === title);
    res.send(filtered.length ? filtered : "No books found with this title");
});

module.exports = router;
