
const User = require('../models/User');

// Get all team members
const getUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select('name email role')
      .sort({ name: 1 });

    res.status(200).json({
      count: users.length,
      users,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch team members',
    });
  }
};

module.exports = { getUsers };
