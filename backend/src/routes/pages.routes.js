const router = require('express').Router();
const PagesController = require('../controllers/pages.controller');
const { auth, authorize } = require('../middleware/auth');

// Public
router.get('/', PagesController.getAll);
router.get('/:slug', PagesController.getBySlug);

// Admin
router.post('/', auth, authorize('admin'), PagesController.create);
router.put('/:id', auth, authorize('admin', 'editor'), PagesController.update);

module.exports = router;
