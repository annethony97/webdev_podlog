const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Static files (images, PDFs, CSS) served from /public
app.use(express.static(path.join(__dirname, "public")));

// View templating engine: EJS, templates in /pages
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "pages"));

// parse application/json
app.use(express.json());

// For parsing application/x-www-form-urlencoded
app.use(express.urlencoded({ extended: true }));

// Routes
// Three routes that accept data
app.get("/", (req, res) => {
  res.render("landingpage");
});

app.get("/search", (req, res) => {
  res.render("search");
});

app.get("/profile", (req, res) => {
  res.render("profile");
});

// API Route
 


app.listen(PORT, () => {
  console.log(`PodLog running on http://localhost:${PORT}`);
});

// Configuring middleware
app.use(express.static("public"));
app.set("view engine", "ejs");
app.set("pages", "./pages");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


