const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { registerRules, loginRules, updatePasswordRules } = require('../validators/authValidator');
const validate = require('../middleware/validationMiddleware');
const authMiddleware = require('../middleware/authMiddleware');

// Public routes
router.post('/register', registerRules, validate, authController.register);
router.post('/login', loginRules, validate, authController.login);

// Authenticated route (all roles)
router.put('/update-password', authMiddleware, updatePasswordRules, validate, authController.updatePassword);

module.exports = router;
