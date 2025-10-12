import express from 'express';
const router = express.Router();
// getNearbyStores ko yahan import karna hai
import { registerStore, loginStore, getNearbyStores } from '../controllers/storeController.js';

router.post('/register', registerStore);
router.post('/login', loginStore);

// YEH ROUTE AAPKI FILE MEIN MISSING HAI
router.get('/nearby', getNearbyStores);

export default router;



