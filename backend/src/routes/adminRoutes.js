const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { createUserRules, createStoreRules } = require('../validators/adminValidator');
const validate = require('../middleware/validationMiddleware');
const authMiddleware = require('../middleware/authMiddleware');
const requireRole = require('../middleware/roleMiddleware');

// All admin routes require JWT auth and 'admin' role
router.use(authMiddleware);
router.use(requireRole('admin'));

router.get('/dashboard', adminController.getDashboard);
router.post('/users', createUserRules, validate, adminController.createUser);
router.get('/users', adminController.getUsers);
router.get('/users/:id', adminController.getUserById);

router.post('/stores', createStoreRules, validate, adminController.createStore);
router.get('/stores', adminController.getStores);

module.exports = router;
