const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const DATA_DIR = path.join(__dirname, '..', 'data');

// Mock Data for seeding
const MOCK_ANNOUNCEMENTS = [
  { _id: "m1", title: "Admissions Open for Session 2026-2027", content: "Registration forms for nursery to class IX are available now. Please apply online or visit the school reception desk.", date: new Date().toISOString(), imageUrl: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=600&q=80" },
  { _id: "m2", title: "Annual Science & Art Exhibition on June 20", content: "Students are invited to display their creative and scientific models. Parents are welcome to attend from 9:00 AM to 1:00 PM.", date: new Date(Date.now() - 86400000 * 2).toISOString(), imageUrl: "https://images.unsplash.com/photo-1564069114553-7215e1ff1890?auto=format&fit=crop&w=600&q=80" },
  { _id: "m3", title: "Fit India Movement Week Celebrations", content: "Our school is hosting yoga, athletics, and nutritional counseling sessions all week to encourage active living.", date: new Date(Date.now() - 86400000 * 5).toISOString(), imageUrl: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=600&q=80" }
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

const init = () => {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR);
  }

  const files = {
    'announcements.json': MOCK_ANNOUNCEMENTS,
    'gallery.json': MOCK_GALLERY,
    'facilities.json': MOCK_FACILITIES,
    'enquiries.json': [],
    'users.json': []
  };

  Object.entries(files).forEach(([file, defaultData]) => {
    const filePath = path.join(DATA_DIR, file);
    if (!fs.existsSync(filePath)) {
      if (file === 'users.json') {
        // Seed default admin user
        const salt = bcrypt.genSaltSync(10);
        const hashedPassword = bcrypt.hashSync('admin123', salt);
        const adminUser = {
          _id: "admin-id",
          username: "admin",
          password: hashedPassword,
          createdAt: new Date().toISOString()
        };
        fs.writeFileSync(filePath, JSON.stringify([adminUser], null, 2));
      } else {
        fs.writeFileSync(filePath, JSON.stringify(defaultData, null, 2));
      }
    }
  });
};

const getFilePath = (collection) => path.join(DATA_DIR, `${collection}.json`);

const get = (collection) => {
  try {
    const data = fs.readFileSync(getFilePath(collection), 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

const save = (collection, data) => {
  fs.writeFileSync(getFilePath(collection), JSON.stringify(data, null, 2));
};

const create = (collection, item) => {
  const list = get(collection);
  const newItem = {
    _id: Math.random().toString(36).substring(2, 9),
    createdAt: new Date().toISOString(),
    date: new Date().toISOString(),
    ...item
  };
  list.push(newItem);
  save(collection, list);
  return newItem;
};

const remove = (collection, id) => {
  let list = get(collection);
  list = list.filter(item => item._id !== id);
  save(collection, list);
  return true;
};

const findOne = (collection, query) => {
  const list = get(collection);
  return list.find(item => {
    return Object.entries(query).every(([key, val]) => item[key] === val);
  });
};

const findById = (collection, id) => {
  const list = get(collection);
  return list.find(item => item._id === id);
};

// Initialize folder and files
init();

module.exports = {
  get,
  create,
  remove,
  findOne,
  findById
};
