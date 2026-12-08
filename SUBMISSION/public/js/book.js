// book page - gets the details for one book
$(document).ready(function () {

    const id = $('#book').data('id');
    let book = {};

    $.getJSON('https://openlibrary.org/works/' + id + '.json')
        .done(function (data) {
            $('#message').hide();

            $('#title').text(data.title);
            $('#published').text(data.first_publish_date || 'Unknown');

            // the cover is the first one in the covers array
            let cover = null;
            if (data.covers) {
                cover = data.covers[0];
            }
            $('#cover').attr('src', getCover(cover));

            // description can be a string or an object with a value inside
            let description = 'No description available.';
            if (typeof data.description == 'string') {
                description = data.description;
            } else if (data.description) {
                description = data.description.value;
            }
            $('#description').text(description);

            // show the first 10 subjects as badges
            if (data.subjects) {
                data.subjects.slice(0, 10).forEach(function (subject) {
                    $('#subjects').append($('<span class="badge bg-secondary me-1 mb-1"></span>').text(subject));
                });
            }

            // save the details so the book can be added to the reading list
            book = { id: id, title: data.title, author: 'Unknown author', cover: cover };

            // the book only has a link to the author, so get the author's name separately
            if (data.authors) {
                $.getJSON('https://openlibrary.org' + data.authors[0].author.key + '.json')
                    .done(function (author) {
                        $('#author').text(author.name);
                        book.author = author.name;
                    })
                    .fail(function () {
                        $('#author').text('Unknown author');
                    });
            } else {
                $('#author').text('Unknown author');
            }

            checkSaved();
            $('#details').removeClass('d-none').hide().fadeIn(500);
        })
        .fail(function () {
            $('#message').text('Sorry, this book could not be found.');
        });

    // change the button if the book is already in the reading list
    function checkSaved() {
        const list = getList();
        for (let i = 0; i < list.length; i++) {
            if (list[i].id == id) {
                $('#saveBtn').text('Saved to reading list').prop('disabled', true);
            }
        }
    }

    // add the book to the reading list
    $('#saveBtn').click(function () {
        const list = getList();
        list.push(book);
        saveList(list);
        checkSaved();
    });

});
