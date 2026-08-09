const express = require('express');
const router = express.Router();
const storeOwnerController = require('../controllers/storeOwnerController');
const authMiddleware = require('../middleware/authMiddleware');
const requireRole = require('../middleware/roleMiddleware');

// Store Owner routes require JWT auth and 'store_owner' role
router.use(authMiddleware);
router.use(requireRole('store_owner'));

router.get('/dashboard', storeOwnerController.getDashboard);

module.exports = router;
