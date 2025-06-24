
const express = require('express');
const { 
  getNews,
  getNewsById,
  createNews,
  updateNews,
  deleteNews,
  getNewsByTag
} = require('../controllers/newsController');
const { protect, authorize } = require('../middlewares/auth');
const { upload } = require('../middlewares/upload');

const router = express.Router();

// Routes publiques
router.get('/', getNews);
router.get('/:id', getNewsById);
router.get('/tags/:tag', getNewsByTag);

// Routes protégées
router.post('/', protect, authorize('publisher', 'admin'), upload.single('image'), createNews);
router.put('/:id', protect, upload.single('image'), updateNews);
router.delete('/:id', protect, deleteNews);

module.exports = router;
