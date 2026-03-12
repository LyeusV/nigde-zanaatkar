const router = require('express').Router();
const SettingsController = require('../controllers/settings.controller');
const { auth, authorize } = require('../middleware/auth');

// Public
router.get('/', SettingsController.getPublic);

// Admin
router.get('/all', auth, authorize('admin'), SettingsController.getAll);
router.get('/group/:group', auth, authorize('admin'), SettingsController.getByGroup);
router.put('/', auth, authorize('admin'), SettingsController.upsert);
router.put('/bulk', auth, authorize('admin'), SettingsController.bulkUpdate);

module.exports = router;
