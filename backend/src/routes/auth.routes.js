const router = require('express').Router();
const AuthController = require('../controllers/auth.controller');
const { auth, authorize } = require('../middleware/auth');

// POST /api/auth/login
router.post('/login', AuthController.login);

// POST /api/auth/register (admin sadece)
router.post('/register', auth, authorize('admin'), AuthController.register);

// GET /api/auth/profile
router.get('/profile', auth, AuthController.getProfile);

module.exports = router;
