const router = require('express').Router();
const MediaController = require('../controllers/media.controller');
const { auth, optionalAuth, authorize } = require('../middleware/auth');
const { uploadSingle, uploadMultiple } = require('../middleware/upload');

// Admin only
router.post('/upload', auth, authorize('admin', 'editor'), uploadSingle, MediaController.upload);
router.post('/upload-multiple', auth, authorize('admin', 'editor'), uploadMultiple, MediaController.uploadMultiple);
router.get('/', optionalAuth, MediaController.getAll);
router.delete('/:id', auth, authorize('admin'), MediaController.delete);

module.exports = router;
