const router = require('express').Router();
const ContentController = require('../controllers/content.controller');
const { auth, authorize } = require('../middleware/auth');

// Public
router.get('/craftsman/:craftsmanId', ContentController.getByCraftsman);
router.get('/:id', ContentController.getById);

// Admin
router.post('/', auth, authorize('admin', 'editor'), ContentController.create);
router.put('/:id', auth, authorize('admin', 'editor'), ContentController.update);
router.delete('/:id', auth, authorize('admin'), ContentController.delete);

module.exports = router;
