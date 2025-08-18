import { Router } from 'express';
import carRoutes from './cars.js';
import customerRoutes from './customers.js';
import rentalRoutes from './rentals.js';

const router = Router();

router.use('/cars', carRoutes);
router.use('/customers', customerRoutes);
router.use('/rentals', rentalRoutes);

export default router;
