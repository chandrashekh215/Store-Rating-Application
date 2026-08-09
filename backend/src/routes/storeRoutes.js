const express = require('express');
const router = express.Router();
const storeController = require('../controllers/storeController');
const authMiddleware = require('../middleware/authMiddleware');

// Get stores (accessible to authenticated users)
router.get('/', authMiddleware, storeController.getStores);

module.exports = router;
