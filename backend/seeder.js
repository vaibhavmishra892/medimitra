import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import { stores } from './data/stores.js';
import { medicines } from './data/medicines.js';
import Store from './models/Store.js';
import Medicine from './models/Medicine.js';

dotenv.config();
connectDB();

const importData = async () => {
    try {
        // Step 1: Only delete seeder data, preserve real pharmacy data
        await Medicine.deleteMany({ isSeederData: true });
        console.log('Old seeder data cleared...');

        // Step 2: Check if stores already exist, if not create them
        let existingStores = await Store.find({});
        if (existingStores.length === 0) {
            const createdStores = await Store.create(stores);
            console.log('10 new stores created...');
            existingStores = createdStores;
        } else {
            console.log('Using existing stores...');
        }

        // Step 3: Har store ke liye random medicines aur prices generate karna
        const medicineList = [];
        existingStores.forEach(store => {
            // Har store ke liye 20 se 40 random dawaiyan chuno
            const shuffledMeds = medicines.sort(() => 0.5 - Math.random());
            const selectedMeds = shuffledMeds.slice(0, Math.floor(Math.random() * 20) + 20);

            selectedMeds.forEach(medName => {
                const quantity = Math.floor(Math.random() * 50) + 10; // Random quantity between 10-60
                medicineList.push({
                    store: store._id,
                    name: medName,
                    manufacturer: 'Generic Co.',
                    price: parseFloat((Math.random() * 100 + 10).toFixed(2)), // ₹10 se ₹110 ke beech random price
                    quantity: quantity,
                    inStock: quantity > 0,
                    isSeederData: true  // Mark as seeder data
                });
            });
        });

        // Step 4: Saari medicines ko database mein daalna
        await Medicine.insertMany(medicineList);
        console.log('Medicines imported...');

        console.log('Data Imported Successfully! ✅');
        process.exit();
    } catch (error) {
        console.error(`Error: ${error}`);
        process.exit(1);
    }
};


const destroyData = async () => {
    try {
        await Medicine.deleteMany();
        await Store.deleteMany();
        console.log('Data Destroyed!');
        process.exit();
    } catch (error) {
        console.error(`Error: ${error}`);
        process.exit(1);
    }
};

// Command line argument check karna
if (process.argv[2] === '-d') {
    destroyData();
} else {
    importData();
}