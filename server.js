const express = require("express");
const path = require("path");
const db = require("./database");

const app = express();
const PORT = process.env.PORT || 3000;

// Static files (images, PDFs, CSS) served from /public
app.use(express.static(path.join(__dirname, "public")));

// View templating engine: EJS, templates in /pages
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "pages"));
app.use(express.static("public"));
app.set("pages", "./pages");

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

app.get("/profile", async (req, res, next) => {
    try {
        const entries = await db.getListeningEntries();
        res.render("profile", { entries });
    } catch (error) {
        next(error);
    }
});

app.post("/review", (req, res) => {
    res.send("Review added to your profile.");
})

// External podcast API route
const podcastIndexApi = require('podcast-index-api')

const api = podcastIndexApi(
    process.env.XXJFBBAAHNV8VJCZLSW5,
    process.env.L9BZs$C$KkJ9nX4zA9^TMhSFR7jzwhX^82fvmbPt,
    'podlog/1.0 (https://podlog.com)', // your own User-Agent
)

async function main() {
    const { feeds } = await api.searchByTerm('Serial')
    console.log(feeds[0].title)
}

main().catch(console.error)

import podcastIndexApi from 'podcast-index-api'

const api = podcastIndexApi(XXJFBBAAHNV8VJCZLSW5, L9BZs$C$KkJ9nX4zA9^TMhSFR7jzwhX^82fvmbPt, 'podlog/1.0 (https://podlog.com)')

// the error class is available on the default import:
const { PodcastIndexError } = podcastIndexApi

// async / await
const results = await api.searchByTerm('Serial')

// or with .then()
api.searchByTerm('Serial').then((results) => {
    console.log(results)
})

// I have no idea if the API implementation is done yet or not I'm going to check back later -AK





// Podcast categories
app.post("/library", async (req, res, next) => {
    try {
        await db.addListeningEntry({
            collection_id: req.body.collection_id,
            title: req.body.title,
            artist: req.body.artist,
            artwork_url: req.body.artwork_url,
            status: req.body.status,
            rating: req.body.rating,
            review: req.body.review
        });
        res.redirect("/profile");
    } catch (error) {
        next(error);
    }
});

// Update and Delete routes
app.post("/library/:id/update", async (req, res, next) => {
    try {
        await db.updateListeningEntry(req.params.id, {
            status: req.body.status,
            rating: req.body.rating,
            review: req.body.review
        });
        res.redirect("/profile");
    } catch (error) {
        next(error);
    }
});

app.post("/library/:id/delete", async (req, res, next) => {
    try {
        await db.deleteListeningEntry(req.params.id);
        res.redirect("/profile");
    } catch (error) {
        next(error);
    }
});

// Error handling middleware
db.initializeDatabase()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`PodLog running on http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error("Unable to initialize SQLite database:", error);
        process.exit(1);
    });



