// home page - show 8 popular fantasy books
$(document).ready(function () {

    $.getJSON('https://openlibrary.org/subjects/fantasy.json', { limit: 8 })
        .done(function (data) {
            $('#loading').hide();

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
            $('#loading').text('Sorry, the books could not be loaded.');
        });

});
