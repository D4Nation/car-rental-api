import { Router } from 'express';
import { createCar, listCars, getCar, updateCar, deleteCar } from '../controllers/carsController.js';
import { createCarRules, updateCarRules } from '../validators/cars.js';
import { handleValidation } from '../middleware/validate.js';

const router = Router();

router.post('/', createCarRules, handleValidation, createCar);
router.get('/', listCars);
router.get('/:id', getCar);
router.put('/:id', updateCarRules, handleValidation, updateCar);
router.delete('/:id', deleteCar);

export default router;
