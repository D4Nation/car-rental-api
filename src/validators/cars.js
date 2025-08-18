import { body } from 'express-validator';

export const createCarRules = [
  body('make').isString().trim().notEmpty().withMessage('make is required'),
  body('model').isString().trim().notEmpty().withMessage('model is required'),
  body('dailyRate').isNumeric().withMessage('dailyRate must be a number'),
];

export const updateCarRules = [
  body('make').optional().isString().trim(),
  body('model').optional().isString().trim(),
  body('dailyRate').optional().isNumeric(),
  body('available').optional().isBoolean(),
];
