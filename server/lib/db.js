import mongoose from "mongoose";
import dns from "dns";

// Function to connect to the mongodb database
export const connectDB = async () => {
    try {
        // Set fallback DNS servers (e.g. Google Public DNS) to resolve MongoDB Atlas SRV records
        dns.setServers(["8.8.8.8", "1.1.1.1"]);

        mongoose.connection.on('connected', () => console.log('Database Connected'));
        // Mongoose v6+ uses the new parser and unified topology by default.
        await mongoose.connect(process.env.MONGODB_URI);
        return;
    } catch (error) {
        console.error('Failed to connect to MongoDB:', error.message || error);
        // Exit process to avoid running the server without a DB connection
        process.exit(1);
    }
}