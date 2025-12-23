const express = require('express');
const router = express.Router();
const {
  submitContact,
  getContacts,
  getContact,
  updateContact,
  deleteContact
} = require('../controllers/contactController');
const { protect, admin, optionalAuth } = require('../middleware/auth');
const { validateContact } = require('../middleware/validation');

// @route   POST /api/contact
// @desc    Submit contact form
// @access  Public
router.post('/', optionalAuth, validateContact, submitContact);

// @route   GET /api/contact
// @desc    Get all contacts (Admin only)
// @access  Private/Admin
router.get('/', protect, admin, getContacts);

// @route   GET /api/contact/:id
// @desc    Get single contact (Admin only)
// @access  Private/Admin
router.get('/:id', protect, admin, getContact);

// @route   PUT /api/contact/:id
// @desc    Update contact status (Admin only)
// @access  Private/Admin
router.put('/:id', protect, admin, updateContact);

// @route   DELETE /api/contact/:id
// @desc    Delete contact (Admin only)
// @access  Private/Admin
router.delete('/:id', protect, admin, deleteContact);

module.exports = router;
