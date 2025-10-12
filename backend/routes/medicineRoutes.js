import express from 'express';
const router = express.Router();
import { addMedicine, searchMedicines, findNearbyMedicines, getMyMedicines, deleteMedicine } from '../controllers/medicineController.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';

router.route('/').post(authMiddleware, addMedicine);
router.route('/search').get(searchMedicines);
router.route('/nearby').get(findNearbyMedicines);

// NAYE ROUTES
router.route('/mystore').get(authMiddleware, getMyMedicines);
router.route('/:id').delete(authMiddleware, deleteMedicine);

export default router;



