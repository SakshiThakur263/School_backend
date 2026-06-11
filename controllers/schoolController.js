const Announcement = require('../models/Announcement');
const GalleryItem = require('../models/GalleryItem');
const Facility = require('../models/Facility');
const Enquiry = require('../models/Enquiry');
const { checkFallback } = require('../config/db');
const fallbackDb = require('../config/fallbackDbHelper');

// Fallback Mock Data for immediate stunning experience
const MOCK_ANNOUNCEMENTS = [
  { _id: "m1", title: "Admissions Open for Session 2026-2027", content: "Registration forms for nursery to class IX are available now. Please apply online or visit the school reception desk.", date: new Date(), imageUrl: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=600&q=80" },
  { _id: "m2", title: "Annual Science & Art Exhibition on June 20", content: "Students are invited to display their creative and scientific models. Parents are welcome to attend from 9:00 AM to 1:00 PM.", date: new Date(Date.now() - 86400000 * 2), imageUrl: "https://images.unsplash.com/photo-1564069114553-7215e1ff1890?auto=format&fit=crop&w=600&q=80" },
  { _id: "m3", title: "Fit India Movement Week Celebrations", content: "Our school is hosting yoga, athletics, and nutritional counseling sessions all week to encourage active living.", date: new Date(Date.now() - 86400000 * 5), imageUrl: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=600&q=80" }
];

const MOCK_GALLERY = [
  { _id: "g1", title: "Independence Day Celebration", category: "Events", imageUrl: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=600&q=80" },
  { _id: "g2", title: "Computer Lab Session", category: "Infrastructure", imageUrl: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=600&q=80" },
  { _id: "g3", title: "Annual Sports Meet Winner Podium", category: "Sports", imageUrl: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=600&q=80" },
  { _id: "g4", title: "Chemistry Lab Experiment", category: "Academics", imageUrl: "https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&w=600&q=80" },
  { _id: "g5", title: "Art & Craft Workshop", category: "Events", imageUrl: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=600&q=80" },
  { _id: "g6", title: "Well Stocked Library", category: "Infrastructure", imageUrl: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=600&q=80" }
];

const MOCK_FACILITIES = [
  { _id: "f1", name: "Modern Science & Computer Labs", description: "State-of-the-art computer labs with high-speed internet and advanced physics, chemistry, and biology labs for hands-on experiments.", imageUrl: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=600&q=80" },
  { _id: "f2", name: "Rich Library System", description: "A vast collection of reference books, educational journals, encyclopedia, fiction, and e-learning resources for all age groups.", imageUrl: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=600&q=80" },
  { _id: "f3", name: "Smart Classrooms", description: "Equipped with high-definition projectors, interactive smartboards, and modern audio-visual systems to make learning immersive.", imageUrl: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=600&q=80" },
  { _id: "f4", name: "Sports Academy & Playground", description: "Expansive outdoor playfield with facilities for football, basketball, cricket, track events, and specialized training coaches.", imageUrl: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=600&q=80" },
  { _id: "f5", name: "Music, Art & Dance Rooms", description: "Dedicated spaces to nurture artistic talents and creativity under the guidance of skilled faculty mentors.", imageUrl: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80" },
  { _id: "f6", name: "Healthcare & Emergency Clinic", description: "A clean, safe medical room staffed with qualified caretakers to attend to students' healthcare needs and emergency first-aid.", imageUrl: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=600&q=80" }
];

// Get Announcements
exports.getAnnouncements = async (req, res) => {
  try {
    if (checkFallback()) {
      const list = fallbackDb.get('announcements');
      const sorted = [...list].sort((a, b) => new Date(b.date) - new Date(a.date));
      return res.json(sorted);
    }
    const list = await Announcement.find().sort({ date: -1 });
    if (list.length === 0) return res.json(MOCK_ANNOUNCEMENTS);
    res.json(list);
  } catch (error) {
    res.json(MOCK_ANNOUNCEMENTS);
  }
};

// Create Announcement
exports.createAnnouncement = async (req, res) => {
  try {
    const { title, content, imageUrl } = req.body;
    if (checkFallback()) {
      const item = fallbackDb.create('announcements', { title, content, imageUrl });
      return res.status(201).json(item);
    }
    const item = await Announcement.create({ title, content, imageUrl });
    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete Announcement
exports.deleteAnnouncement = async (req, res) => {
  try {
    if (checkFallback()) {
      fallbackDb.remove('announcements', req.params.id);
      return res.json({ message: "Announcement deleted" });
    }
    await Announcement.findByIdAndDelete(req.params.id);
    res.json({ message: "Announcement deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Gallery Items
exports.getGalleryItems = async (req, res) => {
  try {
    if (checkFallback()) {
      const list = fallbackDb.get('gallery');
      const sorted = [...list].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      return res.json(sorted);
    }
    const list = await GalleryItem.find().sort({ createdAt: -1 });
    if (list.length === 0) return res.json(MOCK_GALLERY);
    res.json(list);
  } catch (error) {
    res.json(MOCK_GALLERY);
  }
};

// Create Gallery Item
exports.createGalleryItem = async (req, res) => {
  try {
    const { title, category, imageUrl } = req.body;
    if (checkFallback()) {
      const item = fallbackDb.create('gallery', { title, category, imageUrl });
      return res.status(201).json(item);
    }
    const item = await GalleryItem.create({ title, category, imageUrl });
    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete Gallery Item
exports.deleteGalleryItem = async (req, res) => {
  try {
    if (checkFallback()) {
      fallbackDb.remove('gallery', req.params.id);
      return res.json({ message: "Gallery item deleted" });
    }
    await GalleryItem.findByIdAndDelete(req.params.id);
    res.json({ message: "Gallery item deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Facilities
exports.getFacilities = async (req, res) => {
  try {
    if (checkFallback()) {
      return res.json(fallbackDb.get('facilities'));
    }
    const list = await Facility.find();
    if (list.length === 0) return res.json(MOCK_FACILITIES);
    res.json(list);
  } catch (error) {
    res.json(MOCK_FACILITIES);
  }
};

// Create Facility
exports.createFacility = async (req, res) => {
  try {
    const { name, description, imageUrl } = req.body;
    if (checkFallback()) {
      const item = fallbackDb.create('facilities', { name, description, imageUrl });
      return res.status(201).json(item);
    }
    const item = await Facility.create({ name, description, imageUrl });
    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete Facility
exports.deleteFacility = async (req, res) => {
  try {
    if (checkFallback()) {
      fallbackDb.remove('facilities', req.params.id);
      return res.json({ message: "Facility deleted" });
    }
    await Facility.findByIdAndDelete(req.params.id);
    res.json({ message: "Facility deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Submit Enquiry Form
exports.submitEnquiry = async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;
    if (!name || !email || !phone || !message) {
      return res.status(400).json({ error: "All fields are required" });
    }
    if (checkFallback()) {
      const item = fallbackDb.create('enquiries', { name, email, phone, message });
      return res.status(201).json({ success: true, message: "Enquiry submitted successfully", data: item });
    }
    const item = await Enquiry.create({ name, email, phone, message });
    res.status(201).json({ success: true, message: "Enquiry submitted successfully", data: item });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Enquiries
exports.getEnquiries = async (req, res) => {
  try {
    if (checkFallback()) {
      const list = fallbackDb.get('enquiries');
      const sorted = [...list].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      return res.json(sorted);
    }
    const list = await Enquiry.find().sort({ createdAt: -1 });
    res.json(list);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
