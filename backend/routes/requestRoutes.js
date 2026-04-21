const express = require('express');
const router = express.Router();
const { getRequests, getMyRequests, getServiceRequests, createRequest, updateRequestStatus, deleteRequest } = require('../controllers/requestController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, admin, getRequests)
  .post(protect, createRequest);

router.route('/my')
  .get(protect, getMyRequests);

router.route('/received')
  .get(protect, getServiceRequests);

router.route('/:id')
  .put(protect, updateRequestStatus)
  .delete(protect, deleteRequest);

module.exports = router;
