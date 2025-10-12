import express from 'express';
const router = express.Router();
// Humne jo controller banaye the, unhi functions ko import kar rahe hain
import { registerUser, loginUser } from '../controllers/userController.js';

// Public routes
// Ye URL banayega: POST /api/users/register
router.post('/register', registerUser);

// Ye URL banayega: POST /api/users/login
router.post('/login', loginUser);

// Note: Profile routes hum baad mein banayenge
// router.get('/profile', authMiddleware, getProfile);
// router.put('/profile', authMiddleware, updateProfile);

export default router;






