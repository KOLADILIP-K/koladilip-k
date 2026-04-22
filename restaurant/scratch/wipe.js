const mongoose = require('mongoose');
require('dotenv').config();

const clearDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to DB. Wiping collections...');
        const collections = mongoose.connection.collections;
        for (const key in collections) {
            await collections[key].drop();
        }
        console.log('Database wiped successfully.');
        process.exit(0);
    } catch (err) {
        console.error('Wipe failed or nothing to wipe.', err.message);
        process.exit(0); // If they don't exist, it might err, but it's fine.
    }
}

clearDB();
