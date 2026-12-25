# EJS To-Do List

This is a to-do list web app I built with Node.js, Express, and EJS templates while learning how to pass data from a server to a page.

The home page shows today's date and my list of tasks, and I can add new items from the form. There is also a Work list at `/work` for work tasks, and an About page. The same EJS template renders both lists, just with different data — that was the main idea I was practicing.

One honest note: items are stored in memory, so the lists reset when the server restarts.

## How to run it

You need Node.js:

```
npm install
node app.js
```

Then open http://localhost:3000 in your browser.

Fuad Tafese — github.com/fuad-tafese-dev
