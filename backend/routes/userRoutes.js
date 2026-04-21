const express = require('express');
const router = express.Router();
const { getUsers, createUser, updateUser, deleteUser, toggleUserStatus, getUserProfile, updateUserProfile } = require('../controllers/userController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, admin, getUsers)
  .post(protect, admin, createUser);

router.route('/profile')
  .get(protect, getUserProfile)
  .put(protect, updateUserProfile);

router.route('/:id')
  .put(protect, admin, updateUser)
  .delete(protect, admin, deleteUser);

router.route('/:id/status')
  .put(protect, admin, toggleUserStatus);

module.exports = router;
