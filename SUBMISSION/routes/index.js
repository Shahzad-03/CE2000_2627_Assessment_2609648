const express = require('express');
const router = express.Router();

// subjects shown on the home page
const subjects = ['fantasy', 'science_fiction', 'mystery', 'romance', 'horror', 'history', 'biography', 'poetry'];

// home page
router.get('/', function (req, res) {
    res.render('pages/home', { title: 'Home', page: 'home', subjects: subjects });
});

// search page, the search text comes from ?q= in the url
router.get('/search', function (req, res) {
    const search = req.query.q || '';
    res.render('pages/search', { title: 'Search', page: 'search', search: search });
});

// books in a subject e.g. /subject/fantasy
router.get('/subject/:name', function (req, res, next) {
    const name = req.params.name;

    // only allow subjects from the list, anything else goes to the 404 page
    if (!subjects.includes(name)) {
        return next();
    }

    res.render('pages/subject', { title: name.replace('_', ' '), page: '', subject: name });
});

// single book page e.g. /book/OL45804W
router.get('/book/:id', function (req, res) {
    res.render('pages/book', { title: 'Book', page: '', id: req.params.id });
});

// reading list page
router.get('/reading-list', function (req, res) {
    res.render('pages/reading-list', { title: 'Reading list', page: 'list' });
});

// about page
router.get('/about', function (req, res) {
    res.render('pages/about', { title: 'About', page: 'about' });
});

module.exports = router;
