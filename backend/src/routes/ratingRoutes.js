const express = require('express');
const router = express.Router();
const ratingController = require('../controllers/ratingController');
const { submitRatingRules, updateRatingRules } = require('../validators/ratingValidator');
const validate = require('../middleware/validationMiddleware');
const authMiddleware = require('../middleware/authMiddleware');
const requireRole = require('../middleware/roleMiddleware');

// Rating routes require JWT auth and 'normal_user' role
router.use(authMiddleware);
router.use(requireRole('normal_user'));

router.post('/', submitRatingRules, validate, ratingController.submitRating);
router.put('/:id', updateRatingRules, validate, ratingController.updateRating);

module.exports = router;
