// PageTurner server
const express = require('express');
const app = express();

const port = process.env.PORT || 8080;

// use ejs for the templates
app.set('view engine', 'ejs');

// css, js and images are in the public folder
app.use(express.static('public'));

// all the page routes are in routes/index.js
const routes = require('./routes/index');
app.use('/', routes);

// if no route matches show the 404 page
app.use(function (req, res) {
    res.status(404).render('pages/404', { title: 'Page not found', page: '' });
});

app.listen(port, function () {
    console.log('Server running on port ' + port);
});
