const { body, param } = require('express-validator');

const submitRatingRules = [
  body('store_id')
    .isInt()
    .withMessage('Store ID must be an integer.'),
  body('rating_value')
    .isInt({ min: 1, max: 5 })
    .withMessage('Rating value must be an integer between 1 and 5.')
];

const updateRatingRules = [
  param('id')
    .isInt()
    .withMessage('Rating ID must be an integer.'),
  body('rating_value')
    .isInt({ min: 1, max: 5 })
    .withMessage('Rating value must be an integer between 1 and 5.')
];

module.exports = {
  submitRatingRules,
  updateRatingRules
};
