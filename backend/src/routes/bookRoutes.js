
const express = require('express');
const { 
  getBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
  getBooksByPublisher,
  getBooksByCategory,
  getBooksByType,
  addBookReview
} = require('../controllers/bookController');
const { protect, authorize } = require('../middlewares/auth');
const { configureUpload } = require('../middlewares/upload');

const router = express.Router();

// Routes publiques
router.get('/', getBooks);
router.get('/:id', getBookById);
router.get('/publisher/:publisherId', getBooksByPublisher);
router.get('/category/:categoryId', getBooksByCategory);
router.get('/type/:type', getBooksByType);

// Routes protégées
router.post('/', protect, authorize('publisher', 'admin'), configureUpload.bookUpload(), createBook);
router.put('/:id', protect, configureUpload.bookUpload(), updateBook);
router.delete('/:id', protect, authorize('admin'), deleteBook);
router.post('/:id/reviews', protect, addBookReview);

module.exports = router;
