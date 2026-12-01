const path = require('path');
const sqlite3 = require('sqlite3').verbose(); // npm install sqlite3

// CRUD functionality for SQLite database

// Create
function addListeningEntry(entry) {
    return new Promise((resolve, reject) => {
        const dbPath = path.resolve(__dirname, 'listening_entries.db');
        const db = new sqlite3.Database(dbPath);
        
        const query = `INSERT INTO listening_entries (title, artist, album, date_listened) VALUES (?, ?, ?, ?)`;
        db.run(query, [entry.title, entry.artist, entry.album, entry.date_listened], function (err) {
            db.close();
            if (err) {
                reject(err);
            } else {
                resolve({ id: this.lastID, ...entry });
            }
        });
    });
}

// Retrieve
function getListeningEntries() {
    return new Promise((resolve, reject) => {
        const dbPath = path.resolve(__dirname, 'listening_entries.db');
        const db = new sqlite3.Database(dbPath);
        
        const query = `SELECT * FROM listening_entries`;
        db.all(query, (err, rows) => {
            db.close();
            if (err) {
                reject(err);
            } else {
                resolve(rows);
            }
        });
    });
}

// Retrieve one
function getListeningEntryById(id) {
    return new Promise((resolve, reject) => {
        const dbPath = path.resolve(__dirname, 'listening_entries.db');
        const db = new sqlite3.Database(dbPath);

        const query = `SELECT * FROM listening_entries WHERE id = ?`;
        db.run(query, [id], function (err) {
            db.close();
            if (err) {
                reject(err);
            } else {
                resolve({ changes: this.changes });
            }
        });
    });
}

module.exports = {
    addListeningEntry,
    getListeningEntries,
    getListeningEntryById,
    deleteListeningEntry
};

// Delete
function deleteListeningEntry(id) {
    return new Promise((resolve, reject) => {
        const dbPath = path.resolve(__dirname, 'listening_entries.db');
        const db = new sqlite3.Database(dbPath);

        const query = `DELETE FROM listening_entries WHERE id = ?`;
        db.run(query, [id], (err) => {
            if (err) {
                reject(err);
            } else {
                resolve();
            }
        });
    });
}