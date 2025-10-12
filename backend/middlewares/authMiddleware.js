import jwt from 'jsonwebtoken';
import asyncHandler from 'express-async-handler';
import Store from '../models/Store.js';
import User from '../models/User.js';

const authMiddleware = asyncHandler(async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Header se token nikalna (Bearer xxxxx)
      token = req.headers.authorization.split(' ')[1];

      // Token ko verify karna
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Token se ID nikal kar Store ya User ko database se dhundhna
      // Hum password nahi select kar rahe
      req.store = await Store.findById(decoded.id).select('-password');
      // Agar store nahi milta to user dhundho
      if (!req.store) {
        req.user = await User.findById(decoded.id).select('-password');
      }

      next(); // Agle function par jao
    } catch (error) {
      console.error(error);
      res.status(401);
      throw new Error('Not authorized, token failed');
    }
  }

  if (!token) {
    res.status(401);
    throw new Error('Not authorized, no token');
  }
});

export { authMiddleware };






