const Request = require('../models/Request');
const Service = require('../models/Service');

const getRequests = async (req, res) => {
  try {
    const requests = await Request.find().populate('serviceId', 'title').populate('requesterId', 'name email');
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMyRequests = async (req, res) => {
  try {
    const requests = await Request.find({ requesterId: req.user.id })
      .populate('serviceId', 'title')
      .populate('requesterId', 'name avatar');
    res.json(requests);
  } catch (error) {
     res.status(500).json({ message: error.message });
  }
};

const getServiceRequests = async (req, res) => {
  try {
    const services = await Service.find({ userId: req.user.id });
    const serviceIds = services.map(s => s._id);
    const requests = await Request.find({ serviceId: { $in: serviceIds } })
      .populate('serviceId', 'title')
      .populate('requesterId', 'name avatar email');
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createRequest = async (req, res) => {
  const { serviceId } = req.body;
  try {
    const request = await Request.create({
      serviceId, requesterId: req.user.id
    });
    res.status(201).json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateRequestStatus = async (req, res) => {
  try {
    const request = await Request.findById(req.params.id);
    if (!request) return res.status(404).json({ message: 'Request not found' });
    
    // Admins and Service Owners can update status
    request.status = req.body.status || request.status;
    const updatedRequest = await request.save();
    res.json(updatedRequest);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteRequest = async (req, res) => {
  try {
    const request = await Request.findById(req.params.id);
    if (!request) return res.status(404).json({ message: 'Request not found' });
    
    if (request.requesterId.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this request' });
    }

    await request.deleteOne();
    res.json({ message: 'Request removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getRequests, getMyRequests, getServiceRequests, createRequest, updateRequestStatus, deleteRequest };
