# PageTurner - Book Finder

**GitHub username:** Shahzad-03
**Name / Student ID:** Shahzad Ali - 2609648

PageTurner is a website for finding books. You can search for books, browse popular books by subject, see the details of a book and save books to a reading list.

The book data comes from the Open Library API. jQuery gets the data and adds it to the page, and the routing is done with Node.js and Express.

## How to run

```
cd SUBMISSION
npm install
npm start
```

Then open the preview on port 8080 in Codio (or go to http://localhost:8080 if running it locally).

## What I used

- **Node.js and Express** - server and routing
- **EJS** - templates. The head, navbar and footer are partials so they are only written once and included on every page.
- **Bootstrap 5** - layout, navbar, cards, buttons and badges
- **jQuery** - getting data from the API with `$.getJSON`, adding it to the page, click events and fade effects

## Pages and routes

| Route | Page |
|---|---|
| `/` | Home page with a search box, subject buttons and popular fantasy books |
| `/search?q=` | Search results |
| `/subject/:name` | Books in a subject e.g. `/subject/fantasy` |
| `/book/:id` | Details for one book e.g. `/book/OL45804W` |
| `/reading-list` | Books saved to the reading list |
| `/about` | About the site |

Any other URL shows a 404 page. The subject route only allows subjects from my list, so something like `/subject/cats` also goes to the 404 page.

## API

I used the [Open Library API](https://openlibrary.org/developers/api). It's free and doesn't need an API key.

- `search.json` - for the search page
- `subjects/{subject}.json` - for the home page and subject pages
- `works/{id}.json` - for the book page
- `authors/{id}.json` - to get the author's name on the book page, as the book data only has a link to the author
- `covers.openlibrary.org` - for the cover images

### Problems / limitations

- The search can be slow sometimes, so I only ask for the fields I need (`fields=key,title,author_name,cover_i`) to make it quicker.
- Not every book has a cover, so I made my own "No cover" image to show instead.
- The description is sometimes a string and sometimes an object with the text inside `value`, so I had to check for both.
- Some books don't have a description or a first published date, so these show "No description available" or "Unknown".
- If the API doesn't respond, a message is shown instead of the page breaking.
- The reading list uses localStorage, so it is only saved in that browser.
- Search only shows the first 20 results.

## Testing

I tested the site in Chrome:
- All the pages load, and wrong URLs show the 404 page
- Searching works, and a search with no results shows a message
- Subject pages load the right books
- Book pages show the details, and books with no cover show my image
- Adding to the reading list, removing a book and clearing the list all work
- No errors in the console

## Future improvements

- Add more results with a "load more" button
- Save the reading list on the server instead of in the browser
- Add an author page
