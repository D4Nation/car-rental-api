import { Router } from 'express';
import { createCustomer, listCustomers, getCustomer, updateCustomer, deleteCustomer } from '../controllers/customersController.js';
import { createCustomerRules, updateCustomerRules } from '../validators/customers.js';
import { handleValidation } from '../middleware/validate.js';

const router = Router();

router.post('/', createCustomerRules, handleValidation, createCustomer);
router.get('/', listCustomers);
router.get('/:id', getCustomer);
router.put('/:id', updateCustomerRules, handleValidation, updateCustomer);
router.delete('/:id', deleteCustomer);

export default router;
