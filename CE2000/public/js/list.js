// reading list page
$(document).ready(function () {

    showList();

    function showList() {
        const list = getList();
        $('#books').empty();

        if (list.length == 0) {
            $('#message').text('Your reading list is empty. Search for a book to add one.');
            $('#clearBtn').hide();
            return;
        }

        $('#message').text('You have ' + list.length + ' book(s) saved.');

        list.forEach(function (book, index) {
            const card = makeCard(book);

            // add a remove button to each card
            const removeBtn = $('<button class="btn btn-outline-danger btn-sm ms-1">Remove</button>');
            removeBtn.click(function () {
                list.splice(index, 1);
                saveList(list);
                card.fadeOut(300, showList);
            });
            card.find('.card-body').append(removeBtn);

            $('#books').append(card);
        });
    }

    // remove everything from the list
    $('#clearBtn').click(function () {
        saveList([]);
        showList();
    });

});
