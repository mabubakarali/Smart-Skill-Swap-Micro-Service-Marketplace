const express = require('express');
const router = express.Router();
const { getServices, getMyServices, createService, updateService, deleteService, toggleServiceStatus } = require('../controllers/serviceController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/')
  .get(getServices) // Browse all services
  .post(protect, createService);

router.route('/me')
  .get(protect, getMyServices); // User specific services

router.route('/:id')
  .put(protect, updateService)
  .delete(protect, deleteService);

router.route('/:id/status')
  .put(protect, admin, toggleServiceStatus);

module.exports = router;
