import asyncHandler from 'express-async-handler';
import Store from '../models/Store.js';
import jwt from 'jsonwebtoken';
import { Client } from '@googlemaps/google-maps-services-js'; 

const mapsClient = new Client({}); 

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// @desc    Register a new store (SIMPLIFIED: No geocoding required)
const registerStore = asyncHandler(async (req, res) => {
    const { storeName, email, password, address, coordinates } = req.body;

    const storeExists = await Store.findOne({ email });
    if (storeExists) {
        res.status(400);
        throw new Error('Store with this email already exists');
    }

    let storeCoordinates;
    
    // Use provided coordinates or default to Mathura coordinates
    if (coordinates && coordinates.lat && coordinates.lng) {
        storeCoordinates = [parseFloat(coordinates.lng), parseFloat(coordinates.lat)];
    } else {
        // Default to Mathura coordinates if no coordinates provided
        storeCoordinates = [77.6473, 27.6045];
        console.log('⚠️  No coordinates provided, using default Mathura location');
    }

    // Create the Store
    const store = await Store.create({
        storeName,
        email,
        password,
        address,
        location: {
            type: 'Point',
            coordinates: storeCoordinates,
        },
    });

    if (store) {
        res.status(201).json({
            _id: store._id,
            storeName: store.storeName,
            email: store.email,
            address: store.address,
            token: generateToken(store._id),
        });
    } else {
        res.status(400);
        throw new Error('Invalid store data received');
    }
});

// @desc    Auth store & get token (Unchanged)
const loginStore = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const store = await Store.findOne({ email });

  if (store && (await store.matchPassword(password))) {
    res.json({
      _id: store._id,
      storeName: store.storeName,
      email: store.email,
      address: store.address,
      token: generateToken(store._id),
    });
  } else {
    res.status(401);
    throw new Error('Invalid email or password');
  }
});

// @desc    Get nearby stores (Unchanged)
const getNearbyStores = asyncHandler(async (req, res) => {
    const { lat, lng, radius } = req.query;
    const maxDistance = (radius || 20) * 1000; 

    if (!lat || !lng) {
        res.status(400);
        throw new Error('Latitude and Longitude are required');
    }
    // ... (logic to find nearby stores) ...
    const stores = await Store.find({
        location: {
            $near: {
                $geometry: { type: 'Point', coordinates: [parseFloat(lng), parseFloat(lat)] },
                $maxDistance: maxDistance,
            },
        },
    }).select('-password');
    res.json(stores);
});

export { registerStore, loginStore, getNearbyStores };



