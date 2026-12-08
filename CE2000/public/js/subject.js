// subject page - shows books for the subject in the url
$(document).ready(function () {

    const subject = $('#subject').data('name');

    $.getJSON('https://openlibrary.org/subjects/' + subject + '.json', { limit: 20 })
        .done(function (data) {
            $('#message').hide();

            data.works.forEach(function (work) {
                const book = {
                    id: getId(work.key),
                    title: work.title,
                    author: work.authors.length ? work.authors[0].name : 'Unknown author',
                    cover: work.cover_id
                };
                $('#books').append(makeCard(book));
            });

            $('#books').hide().fadeIn(500);
        })
        .fail(function () {
            $('#message').text('Sorry, the books could not be loaded.');
        });

});
