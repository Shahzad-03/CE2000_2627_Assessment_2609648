// search page
$(document).ready(function () {

    const search = $('#search').val();

    // don't search if the box is empty
    if (search == '') {
        return;
    }

    $('#message').text('Searching...');

    // only ask for the fields I need so it loads quicker
    $.getJSON('https://openlibrary.org/search.json', {
        q: search,
        limit: 20,
        fields: 'key,title,author_name,cover_i'
    })
        .done(function (data) {
            if (data.docs.length == 0) {
                $('#message').text('No books found for "' + search + '".');
                return;
            }

            $('#message').text('Results for "' + search + '"');

            data.docs.forEach(function (doc) {
                const book = {
                    id: getId(doc.key),
                    title: doc.title,
                    author: doc.author_name ? doc.author_name[0] : 'Unknown author',
                    cover: doc.cover_i
                };
                $('#books').append(makeCard(book));
            });

            $('#books').hide().fadeIn(500);
        })
        .fail(function () {
            $('#message').text('Sorry, something went wrong with the search. Please try again.');
        });

});
