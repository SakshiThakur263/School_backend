const mongoose = require('mongoose');
const dns = require('dns');

// DNS server override to resolve local DNS querySrv loopback issue on Windows
try {
  const servers = dns.getServers();
  if (servers.length === 1 && servers[0] === '127.0.0.1') {
    dns.setServers(['8.8.8.8', '1.1.1.1']);
    console.log('Local DNS loopback detected. Overrode Node.js DNS servers to Google and Cloudflare.');
  }
} catch (err) {
  // Ignore DNS configuration errors
}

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
