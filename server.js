const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const fs = require('fs');
const { connectDB } = require('./config/db');

// Load env vars
dotenv.config();

// Connect Database
connectDB();

// Seed Admin User
const adminController = require('./controllers/adminController');
setTimeout(() => {
  adminController.seedAdmin();
}, 2000);

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Ensure uploads folder exists
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
}
app.use('/uploads', express.static(uploadsDir));

// Import controllers
const schoolController = require('./controllers/schoolController');
const chatbotController = require('./controllers/chatbotController');

// API Routes
// Auth
app.post('/api/admin/login', adminController.loginAdmin);

// Announcements
app.get('/api/announcements', schoolController.getAnnouncements);
app.post('/api/announcements', adminController.protect, schoolController.createAnnouncement);
app.delete('/api/announcements/:id', adminController.protect, schoolController.deleteAnnouncement);

// Gallery
app.get('/api/gallery', schoolController.getGalleryItems);
app.post('/api/gallery', adminController.protect, schoolController.createGalleryItem);
app.delete('/api/gallery/:id', adminController.protect, schoolController.deleteGalleryItem);

// Facilities
app.get('/api/facilities', schoolController.getFacilities);
app.post('/api/facilities', adminController.protect, schoolController.createFacility);
app.delete('/api/facilities/:id', adminController.protect, schoolController.deleteFacility);

// Enquiry
app.post('/api/enquiry', schoolController.submitEnquiry);
app.get('/api/enquiry', adminController.protect, schoolController.getEnquiries);

// Chatbot
app.post('/api/chatbot', chatbotController.handleChatMessage);

// Root Endpoint
app.get('/', (req, res) => {
  res.json({ message: "Welcome to St. Norbert School API Portal" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
