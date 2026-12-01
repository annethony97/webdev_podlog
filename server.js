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

app.listen(PORT, () => {
    console.log(`PodLog running on http://localhost:${PORT}`);
});

// External podcast API route
app.get("/api/search", async (req, res) => {

    const term = req.query.term;

    if (!term) {
        return res.status(400).json({
            error: "Search term is required"
        });
    }

    try {
        const response = await fetch(
            `https://itunes.apple.com/search?term=${encodeURIComponent(term)}&entity=podcast&limit=10`
        );

        if (!response.ok) {
            throw new Error("API request failed");
        }

        const data = await response.json();

        // add specific podcast categories here (title, production, genre, etc)

    } catch (error) {
        res.status(502).json({
            error: "Unable to retrieve podcasts"
        });
    }
});


// Configuring middleware
app.use(express.static("public"));
app.set("view engine", "ejs");
app.set("pages", "./pages");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


