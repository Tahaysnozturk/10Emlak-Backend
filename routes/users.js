const express = require('express');
const {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  getUserListings
} = require('../controllers/userController');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

// Admin routes
router.get('/', adminAuth, getAllUsers);
router.delete('/:userId', adminAuth, deleteUser);

// Protected routes (auth required)
router.get('/profile/:id', auth, getUserById);
router.put('/profile', auth, updateUser);
router.get('/:userId/listings', getUserListings);

module.exports = router;
