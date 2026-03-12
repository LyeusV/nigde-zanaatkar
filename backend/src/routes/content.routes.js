const router = require('express').Router();
const ContentController = require('../controllers/content.controller');
const { auth, optionalAuth, authorize } = require('../middleware/auth');

// Public (with optional auth to allow admins to see unpublished content)
router.get('/craftsman/:craftsmanId', optionalAuth, ContentController.getByCraftsman);

// Admin
router.put('/craftsman/:craftsmanId', auth, authorize('admin', 'editor'), ContentController.upsert);
router.delete('/:id', auth, authorize('admin'), ContentController.delete);

module.exports = router;
