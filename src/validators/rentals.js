import { body } from 'express-validator';

export const createRentalRules = [
  body('carId').isString().trim().notEmpty(),
  body('customerId').isString().trim().notEmpty(),
  body('startDate').isISO8601().withMessage('startDate must be ISO8601'),
  body('endDate').isISO8601().withMessage('endDate must be ISO8601'),
];
