
const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

// Create database folder if it doesn't exist
const dbFolder = path.join(__dirname);
if (!fs.existsSync(dbFolder)) {
    fs.mkdirSync(dbFolder, { recursive: true });
}

// Connect to SQLite database
const dbPath = path.join(dbFolder, 'student_feedback.db');
const db = new Database(dbPath);

// Enable foreign keys
db.pragma('foreign_keys = ON');

// Create tables
db.exec(`
    CREATE TABLE IF NOT EXISTS users (
        user_id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        password_hash TEXT NOT NULL,
        role TEXT NOT NULL CHECK(role IN ('student', 'admin'))
    );

    CREATE TABLE IF NOT EXISTS feedback (
        feedback_id INTEGER PRIMARY KEY AUTOINCREMENT,
        student_id INTEGER NOT NULL,
        title TEXT NOT NULL,
        category TEXT NOT NULL,
        description TEXT NOT NULL,
        rating INTEGER CHECK(rating BETWEEN 1 AND 5),
        status TEXT NOT NULL DEFAULT 'Pending'
            CHECK(status IN ('Pending', 'In Progress', 'Resolved')),
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (student_id) REFERENCES users(user_id)
    );
`);

console.log('Database connected and tables created successfully!');

module.exports = db;
