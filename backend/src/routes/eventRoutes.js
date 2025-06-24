
const express = require('express');
const { 
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
  attendEvent,
  unattendEvent
} = require('../controllers/eventController');
const { protect, authorize } = require('../middlewares/auth');
const { upload } = require('../middlewares/upload');

const router = express.Router();

// Routes publiques
router.get('/', getEvents);
router.get('/:id', getEventById);

// Routes protégées
router.post('/', protect, authorize('publisher', 'admin'), upload.single('image'), createEvent);
router.put('/:id', protect, upload.single('image'), updateEvent);
router.delete('/:id', protect, authorize('admin'), deleteEvent);
router.post('/:id/attend', protect, attendEvent);
router.post('/:id/unattend', protect, unattendEvent);

module.exports = router;
