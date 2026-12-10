const path = require("path");
const sqlite3 = require("sqlite3").verbose();

const dbPath = path.resolve(__dirname, "podlog.sqlite");
const db = new sqlite3.Database(dbPath);

// Initialize the SQLite database.
function initializeDatabase() {
    return new Promise((resolve, reject) => {
        const query = `
            CREATE TABLE IF NOT EXISTS listening_entries (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                collection_id INTEGER NOT NULL,
                title TEXT NOT NULL,
                artist TEXT,
                artwork_url TEXT,
                status TEXT NOT NULL DEFAULT 'listening',
                is_favorite INTEGER NOT NULL DEFAULT 0,
                rating INTEGER,
                review TEXT,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                UNIQUE(collection_id)
            )
        `;

        db.run(query, (error) => {
            if (error) {
                reject(error);
                return;
            }

            db.all("PRAGMA table_info(listening_entries)", (pragmaError, columns) => {
                if (pragmaError) {
                    reject(pragmaError);
                    return;
                }

                if (columns.some((column) => column.name === "is_favorite")) {
                    resolve();
                    return;
                }

                db.run(
                    "ALTER TABLE listening_entries ADD COLUMN is_favorite INTEGER NOT NULL DEFAULT 0",
                    (migrationError) => {
                        if (migrationError) {
                            reject(migrationError);
                        } else {
                            resolve();
                        }
                    }
                );
            });
        });
    });
}

// Create
function addListeningEntry(entry) {
    return new Promise((resolve, reject) => {
        const query = `
            INSERT INTO listening_entries
            (collection_id, title, artist, artwork_url, status, rating, review)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `;

        db.run(
            query,
            [
                entry.collection_id,
                entry.title,
                entry.artist,
                entry.artwork_url,
                entry.status || "listening",
                entry.rating,
                entry.review
            ],
            function (error) {
                if (error) {
                    reject(error);
                } else {
                    resolve({ id: this.lastID, ...entry });
                }
            }
        );
    });
}

// Retrieve
function getListeningEntries() {
    return new Promise((resolve, reject) => {
        db.all(
            "SELECT * FROM listening_entries ORDER BY updated_at DESC",
            (error, rows) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(rows);
                }
            }
        );
    });
}

// Retrieve one
function getListeningEntryById(id) {
    return new Promise((resolve, reject) => {
        db.get(
            "SELECT * FROM listening_entries WHERE id = ?",
            [id],
            (error, row) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(row);
                }
            }
        );
    });
}

// Update
function updateListeningEntry(id, updates) {
    return new Promise((resolve, reject) => {
        const query = `
            UPDATE listening_entries
            SET status = ?, rating = ?, review = ?, updated_at = CURRENT_TIMESTAMP
            WHERE id = ?
        `;

        db.run(
            query,
            [updates.status, updates.rating, updates.review, id],
            function (error) {
                if (error) {
                    reject(error);
                } else {
                    resolve({ id: Number(id), changes: this.changes });
                }
            }
        );
    });
}

// Set favorite state
function setListeningEntryFavorite(id, isFavorite) {
    return new Promise((resolve, reject) => {
        db.run(
            "UPDATE listening_entries SET is_favorite = ? WHERE id = ?",
            [isFavorite ? 1 : 0, id],
            function (error) {
                if (error) {
                    reject(error);
                } else {
                    resolve({ id: Number(id), changes: this.changes });
                }
            }
        );
    });
}

// Delete
function deleteListeningEntry(id) {
    return new Promise((resolve, reject) => {
        db.run(
            "DELETE FROM listening_entries WHERE id = ?",
            [id],
            function (error) {
                if (error) {
                    reject(error);
                } else {
                    resolve({ changes: this.changes });
                }
            }
        );
    });
}

module.exports = {
    initializeDatabase,
    addListeningEntry,
    getListeningEntries,
    getListeningEntryById,
    updateListeningEntry,
    setListeningEntryFavorite,
    deleteListeningEntry
};
