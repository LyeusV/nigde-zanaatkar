const router = require('express').Router();
const CraftsmenController = require('../controllers/craftsmen.controller');
const { auth, authorize } = require('../middleware/auth');

// Public
router.get('/', CraftsmenController.getAll);
router.get('/:slug', CraftsmenController.getBySlug);

// Admin
router.get('/id/:id', auth, authorize('admin', 'editor'), CraftsmenController.getById);
router.post('/', auth, authorize('admin', 'editor'), CraftsmenController.create);
router.put('/:id', auth, authorize('admin', 'editor'), CraftsmenController.update);
router.delete('/:id', auth, authorize('admin'), CraftsmenController.delete);

module.exports = router;
