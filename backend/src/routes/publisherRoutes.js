
const express = require('express');
const { 
  getPublishers,
  getPublisherById,
  createPublisher,
  updatePublisher,
  deletePublisher,
  getPublishersByUser
} = require('../controllers/publisherController');
const { protect, authorize } = require('../middlewares/auth');
const { upload } = require('../middlewares/upload');

const router = express.Router();

// Routes publiques
router.get('/', getPublishers);
router.get('/:id', getPublisherById);

// Routes protégées
router.post('/', protect, authorize('publisher', 'admin'), upload.single('logo'), createPublisher);
router.put('/:id', protect, upload.single('logo'), updatePublisher);
router.delete('/:id', protect, deletePublisher);
router.get('/user/me', protect, authorize('publisher'), getPublishersByUser);

module.exports = router;
