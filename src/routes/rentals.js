import { Router } from 'express';
import { createRental, listRentals, getRental, cancelRental, returnRental } from '../controllers/rentalsController.js';
import { createRentalRules } from '../validators/rentals.js';
import { handleValidation } from '../middleware/validate.js';

const router = Router();

router.post('/', createRentalRules, handleValidation, createRental);
router.get('/', listRentals);
router.get('/:id', getRental);
router.delete('/:id', cancelRental);
router.post('/:id/return', returnRental);

export default router;
