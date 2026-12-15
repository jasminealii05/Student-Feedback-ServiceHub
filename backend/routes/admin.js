
    const express = require('express');
    const db = require('../database/db');

    const router = express.Router();
    

    // Check if the user is an administrator
    function requireAdmin(req, res, next) {
        if (!req.session.user) {
            return res.status(401).json({
                success: false,
                message: 'Please log in first.'
            });
        }

        if (req.session.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Admin access only.'
            });
        }

        next();
    }

    // Get all student feedback
    router.get('/feedback', requireAdmin, (req, res) => {
        try {
            const feedback = db.prepare(`
                SELECT
                    feedback.feedback_id,
                    feedback.title,
                    feedback.category,
                    feedback.description,
                    feedback.rating,
                    feedback.status,
                    feedback.created_at,
                    users.name AS student_name,
                    users.email AS student_email
                FROM feedback
                JOIN users ON feedback.student_id = users.user_id
                ORDER BY feedback.created_at DESC
            `).all();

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

    // Update feedback status
    router.patch('/feedback/:id/status', requireAdmin, (req, res) => {
        try {
            const feedbackId = Number(req.params.id);
            const { status } = req.body;

            const validStatuses = [
                'Pending',
                'In Progress',
                'Resolved'
            ];

            if (!Number.isInteger(feedbackId) || feedbackId <= 0) {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid feedback ID.'
                });
            }

            if (!validStatuses.includes(status)) {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid feedback status.'
                });
            }

            const result = db.prepare(`
                UPDATE feedback
                SET status = ?
                WHERE feedback_id = ?
            `).run(status, feedbackId);

            if (result.changes === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Feedback not found.'
                });
            }

            res.status(200).json({
                success: true,
                message: 'Feedback status updated successfully!'
            });

        } catch (error) {
            console.error(error);

            res.status(500).json({
                success: false,
                message: 'Could not update feedback status.'
            });
        }
    });
    // Delete feedback
    router.delete('/feedback/:id', requireAdmin, (req, res) => {
          
        try {
            const feedbackId = Number(req.params.id);

            if (!Number.isInteger(feedbackId) || feedbackId <= 0) {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid feedback ID.'
                });
            }

            const result = db.prepare(`
                DELETE FROM feedback
                WHERE feedback_id = ?
            `).run(feedbackId);

            if (result.changes === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Feedback not found.'
                });
            }

            res.status(200).json({
                success: true,
                message: 'Feedback deleted successfully!'
            });

        } catch (error) {
            console.error(error);

            res.status(500).json({
                success: false,
                message: 'Could not delete feedback.'
            });
        }
    });
    module.exports = router;
