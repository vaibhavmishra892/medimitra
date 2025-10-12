import asyncHandler from 'express-async-handler';
import Medicine from '../models/Medicine.js';
import Store from '../models/Store.js';
import { Client } from '@googlemaps/google-maps-services-js';

const mapsClient = new Client({});

// @desc    Add a new medicine OR Update existing medicine stock
const addMedicine = asyncHandler(async (req, res) => {
  const { name, manufacturer, price, quantity, inStock } = req.body; 
  const quantityToAdd = parseInt(quantity);

  // 1. Check for existing medicine (same name AND manufacturer in the same store)
  const existingMedicine = await Medicine.findOne({
    store: req.store._id,
    name: { $regex: new RegExp(`^${name}$`, 'i') }, 
    manufacturer: { $regex: new RegExp(`^${manufacturer}$`, 'i') }, 
  });

  if (existingMedicine) {
    // 2. If medicine exists, update its stock (INCREMENT)
    existingMedicine.quantity += quantityToAdd;
    existingMedicine.price = price;
    existingMedicine.manufacturer = manufacturer || existingMedicine.manufacturer;
    existingMedicine.inStock = existingMedicine.quantity > 0; 

    const updatedMedicine = await existingMedicine.save();
    res.status(200).json(updatedMedicine);
  } else {
    // 3. If medicine is new, create a new entry
    const isNewInStock = quantityToAdd > 0;
    
    const medicine = new Medicine({
      name,
      manufacturer,
      price,
      quantity: quantityToAdd, 
      inStock: isNewInStock,
      store: req.store._id,
    });
    const createdMedicine = await medicine.save();
    res.status(201).json(createdMedicine);
  }
});

// @desc    Search for medicines by name (Unchanged)
const searchMedicines = asyncHandler(async (req, res) => {
  const keyword = req.query.name ? {
    name: { $regex: req.query.name, $options: 'i' },
  } : {};
  const medicines = await Medicine.find({ ...keyword }).populate('store', 'storeName address location');
  res.json(medicines);
});

// @desc    Find medicines in nearby stores by pincode or lat/lng (FINAL FIX: Robust Filtering)
const findNearbyMedicines = asyncHandler(async (req, res) => {
  const { name, lat, lng, pincode } = req.query;
  const maxDistance = 5000;

  if (!name) {
    res.status(400);
    throw new Error('Please provide a medicine name.');
  }

  let coordinates;
  // Geocoding/Coordinate parsing logic
  if (pincode) {
    try {
      const response = await mapsClient.geocode({ params: { address: pincode, region: 'in', key: process.env.GOOGLE_MAPS_API_KEY } });
      if (response.data.results.length > 0) {
        const location = response.data.results[0].geometry.location;
        coordinates = [location.lng, location.lat];
      } else {
        throw new Error('Invalid pincode.');
      }
    } catch (error) {
      res.status(400);
      throw new Error('Could not find location for the provided pincode.');
    }
  } else if (lat && lng) {
    coordinates = [parseFloat(lng), parseFloat(lat)];
  } else {
    res.status(400);
    throw new Error('Please provide pincode or your location (latitude & longitude).');
  }

  const nearbyStores = await Store.find({
    location: {
      $near: {
        $geometry: { type: 'Point', coordinates },
        $maxDistance: maxDistance,
      },
    },
  }).select('_id');
  
  const storeIds = nearbyStores.map(store => store._id);

  if (storeIds.length === 0) {
    return res.json([]);
  }

  // ✅ CRITICAL FIX: Query ensures only In Stock items with quantity > 0 are returned
  const medicines = await Medicine.find({
    name: { $regex: name, $options: 'i' },
    store: { $in: storeIds },
    $and: [
      { inStock: true },
      { quantity: { $gt: 0 } } // Quantity must be greater than zero
    ]
  }).populate('store', 'storeName address location');

  res.json(medicines);
});

// @desc    Get all medicines for a logged-in store (Unchanged)
const getMyMedicines = asyncHandler(async (req, res) => {
    const medicines = await Medicine.find({ store: req.store._id });
    res.json(medicines);
});

// @desc    Delete a medicine (Unchanged)
const deleteMedicine = asyncHandler(async (req, res) => {
    const medicine = await Medicine.findById(req.params.id);

    if (medicine) {
        if (medicine.store.toString() !== req.store._id.toString()) {
            res.status(401);
            throw new Error('Not authorized');
        }
        await medicine.deleteOne();
        res.json({ message: 'Medicine removed' });
    } else {
        res.status(404);
        throw new Error('Medicine not found');
    }
});

export { addMedicine, searchMedicines, findNearbyMedicines, getMyMedicines, deleteMedicine };