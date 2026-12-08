// functions used on more than one page

// returns the cover image link, or my own image if the book has no cover
function getCover(coverId) {
    if (coverId) {
        return 'https://covers.openlibrary.org/b/id/' + coverId + '-M.jpg';
    }
    return '/img/no-cover.svg';
}

// makes a bootstrap card for a book
// book should have id, title, author and cover
function makeCard(book) {
    const card = $(
        '<div class="col-6 col-md-4 col-lg-3 mb-4">' +
            '<div class="card h-100 book-card">' +
                '<img class="card-img-top">' +
                '<div class="card-body">' +
                    '<h6 class="card-title"></h6>' +
                    '<p class="card-text small text-muted"></p>' +
                    '<a class="btn btn-dark btn-sm">View book</a>' +
                '</div>' +
            '</div>' +
        '</div>'
    );

    // using .text() so nothing from the api gets run as html
    card.find('img').attr('src', getCover(book.cover)).attr('alt', book.title);
    card.find('.card-title').text(book.title);
    card.find('.card-text').text(book.author);
    card.find('a').attr('href', '/book/' + book.id);

    return card;
}

// open library keys look like "/works/OL45804W", this gets the id at the end
function getId(key) {
    return key.replace('/works/', '');
}

// reading list is saved in localStorage as a json string
function getList() {
    const list = localStorage.getItem('readingList');
    if (list) {
        return JSON.parse(list);
    }
    return [];
}

function saveList(list) {
    localStorage.setItem('readingList', JSON.stringify(list));
}
