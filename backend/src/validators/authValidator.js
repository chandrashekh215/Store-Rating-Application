const { body } = require('express-validator');

// Validation rule helper for password requirement (8-16 chars, >=1 uppercase, >=1 special char)
const passwordValidation = body('password')
  .isLength({ min: 8, max: 16 })
  .withMessage('Password must be between 8 and 16 characters long.')
  .matches(/[A-Z]/)
  .withMessage('Password must contain at least one uppercase letter.')
  .matches(/[\!\@\#\$\%\^\&\*\(\)\_\+\-\=\[\]\{\}\;\:\'\"\\\|\,\.\<\>\/\?]/)
  .withMessage('Password must contain at least one special character.');

const registerRules = [
  body('name')
    .trim()
    .isLength({ min: 20, max: 60 })
    .withMessage('Name must be between 20 and 60 characters long.'),
  body('email')
    .trim()
    .isEmail()
    .withMessage('Must be a valid RFC-compliant email address.')
    .normalizeEmail(),
  body('address')
    .trim()
    .notEmpty()
    .withMessage('Address is required.')
    .isLength({ max: 400 })
    .withMessage('Address cannot exceed 400 characters.'),
  passwordValidation
];

const loginRules = [
  body('email')
    .trim()
    .isEmail()
    .withMessage('Must be a valid RFC-compliant email address.')
    .normalizeEmail(),
  body('password')
    .notEmpty()
    .withMessage('Password is required.')
];

const updatePasswordRules = [
  body('oldPassword')
    .notEmpty()
    .withMessage('Current password is required.'),
  body('newPassword')
    .isLength({ min: 8, max: 16 })
    .withMessage('New password must be between 8 and 16 characters long.')
    .matches(/[A-Z]/)
    .withMessage('New password must contain at least one uppercase letter.')
    .matches(/[\!\@\#\$\%\^\&\*\(\)\_\+\-\=\[\]\{\}\;\:\'\"\\\|\,\.\<\>\/\?]/)
    .withMessage('New password must contain at least one special character.')
];

module.exports = {
  registerRules,
  loginRules,
  updatePasswordRules
};
