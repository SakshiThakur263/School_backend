const mongoose = require('mongoose');

let useFallback = false;

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/school_db', {
      serverSelectionTimeoutMS: 2000
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Connection Failed: ${error.message}`);
    console.log('--- ENTERING OFFLINE FALLBACK MODE ---');
    console.log('The backend will store all data in local JSON files in the "data" directory.');
    useFallback = true;
    mongoose.set('bufferCommands', false);
  }
};

const checkFallback = () => useFallback;

module.exports = { connectDB, checkFallback };
