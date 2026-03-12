const router = require('express').Router();
const ContentController = require('../controllers/content.controller');
const { auth, authorize } = require('../middleware/auth');

// Public
router.get('/craftsman/:craftsmanId', ContentController.getByCraftsman);

// Admin
router.put('/craftsman/:craftsmanId', auth, authorize('admin', 'editor'), ContentController.upsert);
router.delete('/:id', auth, authorize('admin'), ContentController.delete);

module.exports = router;
