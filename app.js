const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

let items = []; // This stores the to-do items

app.get("/", function (req, res) {
  // Get the current date
  const now = new Date();

  // Format the date using the "en-US" locale
  const formattedDate = now.toLocaleDateString("en-US", {
    weekday: "long", // e.g., "Monday"
    year: "numeric", // e.g., "2024"
    month: "long", // e.g., "August"
    day: "numeric", // e.g., "28"
  });

  // Render the list.ejs template and pass the formatted date
  res.render("list", { currentDay: formattedDate, newListItem: items });
});

app.post("/", function (req, res) {
  const item = req.body.newItem;
  items.push(item);
  res.redirect("/");
});

app.post("/delete", function (req, res) {
  const itemIndex = parseInt(req.body.itemIndex, 10);
  if (!isNaN(itemIndex)) {
    items.splice(itemIndex, 1); // Remove item from the array
  }
  res.redirect("/");
});

app.listen(3000, function () {
  console.log("Server is running on port 3000");
});
