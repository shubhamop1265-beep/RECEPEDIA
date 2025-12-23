const express = require('express');
const router = express.Router();
const {
  getRecipes,
  getRecipe,
  createRecipe,
  updateRecipe,
  deleteRecipe,
  likeRecipe,
  getMyRecipes
} = require('../controllers/recipeController');
const { protect, optionalAuth } = require('../middleware/auth');
const { validateRecipe } = require('../middleware/validation');

// @route   GET /api/recipes
// @desc    Get all recipes (public only if not authenticated)
// @access  Public/Private
router.get('/', optionalAuth, getRecipes);

// @route   GET /api/recipes/my-recipes
// @desc    Get current user's recipes
// @access  Private
router.get('/my-recipes', protect, getMyRecipes);

// @route   GET /api/recipes/:id
// @desc    Get single recipe
// @access  Public/Private
router.get('/:id', optionalAuth, getRecipe);

// @route   POST /api/recipes
// @desc    Create new recipe
// @access  Private
router.post('/', protect, validateRecipe, createRecipe);

// @route   PUT /api/recipes/:id
// @desc    Update recipe
// @access  Private
router.put('/:id', protect, validateRecipe, updateRecipe);

// @route   DELETE /api/recipes/:id
// @desc    Delete recipe
// @access  Private
router.delete('/:id', protect, deleteRecipe);

// @route   PUT /api/recipes/:id/like
// @desc    Like/Unlike recipe
// @access  Private
router.put('/:id/like', protect, likeRecipe);

module.exports = router;
