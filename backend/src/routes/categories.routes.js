const router = require('express').Router();
const CategoriesController = require('../controllers/categories.controller');
const { auth, authorize } = require('../middleware/auth');

// Public
router.get('/', CategoriesController.getAll);
router.get('/:slug', CategoriesController.getBySlug);

// Admin
router.post('/', auth, authorize('admin', 'editor'), CategoriesController.create);
router.put('/:id', auth, authorize('admin', 'editor'), CategoriesController.update);
router.delete('/:id', auth, authorize('admin'), CategoriesController.delete);

module.exports = router;
