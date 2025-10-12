import asyncHandler from 'express-async-handler';
import { Client } from '@googlemaps/google-maps-services-js';

const mapsClient = new Client({});

// @desc    Get location name and coords from pincode
// @route   GET /api/location/pincode?pincode=...
// @access  Public
const getLocationFromPincode = asyncHandler(async (req, res) => {
    const { pincode } = req.query;
    if (!pincode) {
        res.status(400);
        throw new Error('Pincode is required');
    }

    try {
        const response = await mapsClient.geocode({
            params: {
                address: pincode,
                region: 'in',
                key: process.env.GOOGLE_MAPS_API_KEY
            }
        });

        if (response.data.results.length > 0) {
            const result = response.data.results[0];
            const address = result.formatted_address;
            const location = result.geometry.location; // { lat, lng }
            
            // Ab hum naam aur coordinates, dono bhej rahe hain
            res.json({ 
                locationName: address,
                coords: location 
            });
        } else {
            throw new Error('Invalid pincode.');
        }
    } catch (error) {
        res.status(400);
        throw new Error('Could not find location for the provided pincode.');
    }
});

export { getLocationFromPincode };