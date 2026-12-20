
const express = require('express');
const router = express.Router();

const {
  register,
  login,
  me,
  logout,
} = require('../controllers/authController');

const { protect } = require('../middleware/authMiddleware');

// Register a new user
router.post('/register', register);

// Login user
router.post('/login', login);

// Get logged-in user profile
router.get('/me', protect, me);

// Logout user
router.post('/logout', protect, logout);

module.exports = router;
