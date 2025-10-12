import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';

import userRoutes from './routes/userRoutes.js';
import storeRoutes from './routes/storeRoutes.js';
import medicineRoutes from './routes/medicineRoutes.js';

dotenv.config();
connectDB();

const app = express();

// CORS FINAL FIX
app.use(cors());

app.use(express.json());

// API Routes
app.use('/api/users', userRoutes);
app.use('/api/stores', storeRoutes);
app.use('/api/medicines', medicineRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});