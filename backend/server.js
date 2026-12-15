require('dotenv').config();
const express = require('express');
const session = require('express-session');
const path = require('path');

// Connect to SQLite database
const db = require('./database/db');
const authRoutes = require('./routes/auth');
const feedbackRoutes = require('./routes/feedback');
const adminRoutes = require('./routes/admin');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// Serve frontend files
app.use(express.static(path.join(__dirname, '../frontend')));

// Session configuration
app.use(
    session({
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
        cookie: {
            httpOnly: true,
            maxAge: 1000 * 60 * 60
        }
    })
);
// Authentication routes
app.use('/api/auth', authRoutes);
app.use('/api/feedback', feedbackRoutes);
app.use('/api/admin', adminRoutes);

// Test backend
app.get('/api/test', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Student Feedback ServiceHub backend is running!'
    });
});

// Test database
app.get('/api/db-test', (req, res) => {
    try {
        const tables = db.prepare(`
            SELECT name FROM sqlite_master
            WHERE type = 'table'
        `).all();

        res.status(200).json({
            success: true,
            message: 'Database connected successfully!',
            tables: tables.map(table => table.name)
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Database connection failed.'
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});