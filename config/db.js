import mongoose from "mongoose";

const connectDB = async () => {
    const mongoUri = process.env.MONGO_URI || process.env.MONGODB_URI;

    if (!mongoUri) {
        console.warn("⚠️ MONGO_URI is missing in environment variables. Database features will fail until MONGO_URI is set in environment configuration.");
        return false;
    }

    if (mongoose.connection.readyState >= 1) {
        return true;
    }

    try {
        const options = {
            maxPoolSize: 50,           // Maintain up to 50 socket connections
            minPoolSize: 10,           // Maintain at least 10 warm socket connections for fast responses (<50ms)
            serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
            socketTimeoutMS: 45000,     // Close sockets after 45s of inactivity
        };

        const conn = await mongoose.connect(mongoUri, options);
        console.log(`✅ MongoDB Connected (Connection Pool Max: 50): ${conn.connection.host}`);

        // Graceful shutdown handling (local dev environment)
        if (typeof process !== 'undefined' && process.on) {
            const gracefulExit = async (signal) => {
                console.log(`\n⚠️ ${signal} received. Closing MongoDB connection pool...`);
                await mongoose.connection.close();
                console.log('✅ MongoDB connection closed gracefully.');
                process.exit(0);
            };

            process.once('SIGINT', () => gracefulExit('SIGINT'));
            process.once('SIGTERM', () => gracefulExit('SIGTERM'));
        }

        return true;
    } catch (error) {
        console.error(`❌ MongoDB Connection Failed: ${error.message}`);
        return false;
    }
};

export default connectDB;