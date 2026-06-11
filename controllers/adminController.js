const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { checkFallback } = require('../config/db');
const fallbackDb = require('../config/fallbackDbHelper');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'supersecretkeyforschoolwebsite123!@#', {
    expiresIn: '30d'
  });
};

// Seed default admin if none exists
exports.seedAdmin = async () => {
  if (checkFallback()) {
    console.log('Offline mode: Admin seeding is managed by fallback database helper.');
    return;
  }
  try {
    const adminCount = await User.countDocuments();
    if (adminCount === 0) {
      await User.create({
        username: 'admin',
        password: 'admin123' // Will be pre-saved hashed by pre-save middleware
      });
      console.log('Seeded default admin user: admin / admin123');
    }
  } catch (error) {
    console.log('Admin seeding skipped or failed: ' + error.message);
  }
};

// Admin Login
exports.loginAdmin = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: "Please provide username and password" });
    }

    if (checkFallback()) {
      const user = fallbackDb.findOne('users', { username });
      if (user && bcrypt.compareSync(password, user.password)) {
        return res.json({
          token: generateToken(user._id),
          username: user.username
        });
      } else {
        return res.status(401).json({ error: "Invalid username or password" });
      }
    }

    const user = await User.findOne({ username });
    if (user && (await user.matchPassword(password))) {
      res.json({
        token: generateToken(user._id),
        username: user.username
      });
    } else {
      res.status(401).json({ error: "Invalid username or password" });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Verify Token Middleware
exports.protect = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'supersecretkeyforschoolwebsite123!@#');
      
      if (checkFallback()) {
        const user = fallbackDb.findById('users', decoded.id);
        if (!user) {
          return res.status(401).json({ error: "Not authorized, user not found in fallback database" });
        }
        req.user = { _id: user._id, username: user.username };
        return next();
      }

      req.user = await User.findById(decoded.id).select('-password');
      return next();
    } catch (error) {
      return res.status(401).json({ error: "Not authorized, token failed" });
    }
  }
  if (!token) {
    return res.status(401).json({ error: "Not authorized, no token" });
  }
};
