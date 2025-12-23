const express = require('express');
const router = express.Router();
const {
  submitFeedback,
  getFeedback,
  getSingleFeedback,
  updateFeedback,
  deleteFeedback,
  getFeedbackStats
} = require('../controllers/feedbackController');
const { protect, admin, optionalAuth } = require('../middleware/auth');
const { validateFeedback } = require('../middleware/validation');

// @route   POST /api/feedback
// @desc    Submit feedback
// @access  Public
router.post('/', optionalAuth, validateFeedback, submitFeedback);

// @route   GET /api/feedback/stats
// @desc    Get feedback statistics (Admin only)
// @access  Private/Admin
router.get('/stats', protect, admin, getFeedbackStats);

// @route   GET /api/feedback
// @desc    Get all feedback (Admin only)
// @access  Private/Admin
router.get('/', protect, admin, getFeedback);

// @route   GET /api/feedback/:id
// @desc    Get single feedback (Admin only)
// @access  Private/Admin
router.get('/:id', protect, admin, getSingleFeedback);

// @route   PUT /api/feedback/:id
// @desc    Update feedback status (Admin only)
// @access  Private/Admin
router.put('/:id', protect, admin, updateFeedback);

// @route   DELETE /api/feedback/:id
// @desc    Delete feedback (Admin only)
// @access  Private/Admin
router.delete('/:id', protect, admin, deleteFeedback);

module.exports = router;
