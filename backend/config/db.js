const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        if (!process.env.MONGO_URI) throw new Error('MONGO_URI not set in .env');
        await mongoose.connect(process.env.MONGO_URI, {
            // options optional in recent mongoose versions
        });
        console.log('✅ MongoDB Connected : ', mongoose.connection.host);
    } catch (error) {
        console.error('❌ MongoDB connection failed:', error.message);
        process.exit(1);
    }
};

module.exports = connectDB;
