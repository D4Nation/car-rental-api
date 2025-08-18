import { body } from 'express-validator';

export const createCustomerRules = [
  body('name').isString().trim().notEmpty().withMessage('name is required'),
  body('email').isEmail().withMessage('valid email is required'),
  body('phone').isString().trim().notEmpty().withMessage('phone is required'),
];

export const updateCustomerRules = [
  body('name').optional().isString().trim(),
  body('email').optional().isEmail(),
  body('phone').optional().isString().trim(),
];
