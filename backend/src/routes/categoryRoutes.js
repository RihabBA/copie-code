
const express = require('express');
const { 
  getCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory
} = require('../controllers/categoryController');
const { protect, authorize } = require('../middlewares/auth');

const router = express.Router();

// Routes publiques
router.get('/', getCategories);
router.get('/:id', getCategoryById);

// Routes protégées
router.post('/', protect, authorize('publisher', 'admin'), createCategory);
router.put('/:id', protect, authorize('publisher', 'admin'), updateCategory);
router.delete('/:id', protect, authorize('admin'), deleteCategory);

module.exports = router;
