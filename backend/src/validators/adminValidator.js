const { body } = require('express-validator');

const createUserRules = [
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
  body('password')
    .isLength({ min: 8, max: 16 })
    .withMessage('Password must be between 8 and 16 characters long.')
    .matches(/[A-Z]/)
    .withMessage('Password must contain at least one uppercase letter.')
    .matches(/[\!\@\#\$\%\^\&\*\(\)\_\+\-\=\[\]\{\}\;\:\'\"\\\|\,\.\<\>\/\?]/)
    .withMessage('Password must contain at least one special character.'),
  body('role')
    .isIn(['admin', 'normal_user', 'store_owner'])
    .withMessage('Role must be one of: admin, normal_user, store_owner.')
];

const createStoreRules = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Store name is required.')
    .isLength({ max: 100 })
    .withMessage('Store name cannot exceed 100 characters.'),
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
  body('owner_id')
    .optional({ nullable: true })
    .isInt()
    .withMessage('Owner ID must be an integer.')
];

module.exports = {
  createUserRules,
  createStoreRules
};
