const mongoose = require('mongoose');
require('dotenv').config();
const MenuItem = require('../models/MenuItem');
const Order = require('../models/Order');
const Counter = require('../models/Counter');

const resetAndSeed = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to DB. Wiping entire database...');
        
        await mongoose.connection.db.dropDatabase();
        
        console.log('Database wiped successfully. Seeding menu items...');
        
        const preDefinedItems = [
            { name: 'Paneer Butter Masala', price: 250, category: 'Main Course', rating: 4.8 },
            { name: 'Garlic Naan', price: 50, category: 'Main Course', rating: 4.5 },
            { name: 'Crispy Veg Starter', price: 180, category: 'Starter', rating: 4.2 },
            { name: 'Chicken Tikka', price: 320, category: 'Starter', rating: 4.9 },
            { name: 'Chocolate Brownie', price: 150, category: 'Dessert', rating: 4.7 },
            { name: 'Fresh Lime Soda', price: 80, category: 'Drinks', rating: 4.0 },
            { name: 'Hyderabadi Biryani', price: 350, category: 'Main Course', rating: 5.0 },
        ];

        for (const item of preDefinedItems) {
            await MenuItem.create(item);
            console.log(`Added: ${item.name}`);
        }

        console.log('Menu seeding completed successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding menu:', error);
        process.exit(1);
    }
};

resetAndSeed();
