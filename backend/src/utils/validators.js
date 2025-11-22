const { body, param, query } = require('express-validator');

const emailValidator = body('email').isEmail().normalizeEmail().withMessage('Valid email is required');
const passwordValidator = body('password')
  .isLength({ min: 8 })
  .withMessage('Password must be at least 8 characters');
const nameValidator = body('name').trim().notEmpty().withMessage('Name is required');

const signupValidator = [nameValidator, emailValidator, passwordValidator];
const loginValidator = [emailValidator, passwordValidator];

const profileUpdateValidator = [nameValidator.optional()];

const taskCreateValidator = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('description').optional().trim().isLength({ max: 500 }).withMessage('Description too long'),
  body('status')
    .optional()
    .isIn(['open', 'in_progress', 'done'])
    .withMessage('Status must be open, in_progress, or done'),
];

const taskUpdateValidator = [
  body('title').optional().trim().notEmpty().withMessage('Title cannot be empty'),
  body('description').optional().trim().isLength({ max: 500 }).withMessage('Description too long'),
  body('status')
    .optional()
    .isIn(['open', 'in_progress', 'done'])
    .withMessage('Status must be open, in_progress, or done'),
];

const taskIdParamValidator = [param('id').isInt().withMessage('Task id must be an integer')];

const taskListQueryValidator = [
  query('status').optional().isIn(['open', 'in_progress', 'done']),
  query('search').optional().isString(),
];

module.exports = {
  signupValidator,
  loginValidator,
  profileUpdateValidator,
  taskCreateValidator,
  taskUpdateValidator,
  taskIdParamValidator,
  taskListQueryValidator,
};
