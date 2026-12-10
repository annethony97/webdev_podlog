const express = require("express");
const path = require("path");
const db = require("./database");

const app = express();
const PORT = process.env.PORT || 3000;

const podcastIndexApi = require('podcast-index-api');

const api = podcastIndexApi(
  'JMJFEWBPANR7CGNY7XAV',
  '9fV7geJ9vtGJTsKHvK$AbwGPxfs9uW9q#Zan3ukm',
  'webdev_podlog/1.0 (https://github.com/annethony97/webdev_podlog)'
);


async function main() {
    const { feeds } = await api.searchByTerm('Planet Money')
    console.log(feeds[0].title)
    console.log(feeds[0].author)
    console.log(feeds[0].image)
}

main().catch(console.error)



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

function shuffled(feeds) {
    const result = [...feeds];
    for (let index = result.length - 1; index > 0; index -= 1) {
        const swapIndex = Math.floor(Math.random() * (index + 1));
        [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
    }
    return result;
}

// Routes
// Three routes that accept data
app.get("/", async (req, res, next) => {
    try {
        const { feeds } = await api.searchByTerm("Planet Money");
        res.render("landingpage", {
            friendsFeeds: shuffled(feeds).slice(0, 4),
            newEpisodeFeeds: shuffled(feeds).slice(0, 4)
        });
    } catch (error) {
        next(error);
    }
});


app.get("/search", async (req, res, next) => {
    try {
        const q = typeof req.query.q === "string" ? req.query.q.trim() : "";
        const { feeds } = q
            ? await api.searchByTerm(q)
            : await api.podcastsTrending(50);
        res.render("search", {
            feeds: q ? feeds : shuffled(feeds).slice(0, 8),
            q
        });
    } catch (error) {
        next(error);
    }
});
//api get 
app.get("/api/search", async (req, res, next) => {
    try {
        const q = req.query.q || "Planet Money";
        const { feeds } = await api.searchByTerm(q);
        res.json(feeds);
    } catch (error) {
        next(error);
    }
});

// Linked to aticles.ejs, see Article.ejs for html that links to get request. 
app.get("/articles", (req, res) => {
    const articles = [
    {
        id: 1,
        title: "Welcome to the Articles Page!",
        content: "Here are example articles based on our highlighted pocasts. One of them is related to money... "
    },
    {
        id: 2,
        title: "Looks like we haven't got much in terms of searching yet... ",
        content: "Thanks for checking out our page and everything, we are working hard on it! Please look for updates in the future."
    },
]

    res.render("articles", { articles });
});

app.get("/profile", async (req, res, next) => {
    try {
        const entries = await db.getListeningEntries();
        res.render("profile", { entries });
    } catch (error) {
        next(error);
    }
});

app.post("/library", async (req, res, next) => {
    const collectionId = Number(req.body.collection_id);
    const title = typeof req.body.title === "string" ? req.body.title.trim() : "";
    const artist = typeof req.body.artist === "string" ? req.body.artist.trim() : "";
    const artworkUrl = typeof req.body.artwork_url === "string" ? req.body.artwork_url.trim() : "";

    if (!Number.isSafeInteger(collectionId) || collectionId < 1 || !title) {
        return res.status(400).send("A valid podcast ID and title are required.");
    }

    try {
        await db.addListeningEntry({
            collection_id: collectionId,
            title,
            artist,
            artwork_url: artworkUrl,
            status: "listening"
        });
        res.redirect("/profile");
    } catch (error) {
        if (error.code === "SQLITE_CONSTRAINT") {
            return res.status(409).send("This podcast is already in your profile.");
        }
        next(error);
    }
});

app.post("/review", (req, res) => {

    res.send("Review added to your profile. CHANGE 1");
})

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

app.post("/library/:id/favorite", async (req, res, next) => {
    const isFavorite = req.body.is_favorite;
    if (isFavorite !== "0" && isFavorite !== "1") {
        return res.status(400).send("A valid favorite state is required.");
    }

    try {
        await db.setListeningEntryFavorite(req.params.id, isFavorite === "1");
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



