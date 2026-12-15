
const express = require('express');
const db = require('../database/db');

const router = express.Router();

// Check if the user is logged in as a student
function requireStudent(req, res, next) {
    if (!req.session.user) {
        return res.status(401).json({
            success: false,
            message: 'Please log in first.'
        });
    }

    if (req.session.user.role !== 'student') {
        return res.status(403).json({
            success: false,
            message: 'Student access only.'
        });
    }

    next();
}

// Get all feedback submitted by the logged-in student
router.get('/', requireStudent, (req, res) => {
    try {
        const feedback = db.prepare(`
            SELECT * FROM feedback
            WHERE student_id = ?
            ORDER BY created_at DESC
        `).all(req.session.user.userId);

        res.status(200).json({
            success: true,
            feedback
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Could not retrieve feedback.'
        });
    }
});

// Submit new feedback
router.post('/', requireStudent, (req, res) => {
    try {
        const { title, category, description, rating } = req.body;

        const validCategories = [
            'Course',
            'Facilities',
            'Staff',
            'Other'
        ];

        if (!title?.trim() || !category || !description?.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Please complete all required fields.'
            });
        }

        if (!validCategories.includes(category)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid feedback category.'
            });
        }

        if (
            rating !== undefined &&
            rating !== null &&
            rating !== '' &&
            (!Number.isInteger(Number(rating)) ||
                Number(rating) < 1 ||
                Number(rating) > 5)
        ) {
            return res.status(400).json({
                success: false,
                message: 'Rating must be between 1 and 5.'
            });
        }

        const result = db.prepare(`
            INSERT INTO feedback
            (student_id, title, category, description, rating)
            VALUES (?, ?, ?, ?, ?)
        `).run(
            req.session.user.userId,
            title.trim(),
            category,
            description.trim(),
            rating === undefined || rating === null || rating === ''
                ? null
                : Number(rating)
        );

        res.status(201).json({
            success: true,
            message: 'Feedback submitted successfully!',
            feedbackId: result.lastInsertRowid
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Could not submit feedback.'
        });
    }
});

module.exports = router;
