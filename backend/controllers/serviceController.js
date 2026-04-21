const Service = require('../models/Service');
const mongoose = require('mongoose');

const getServices = async (req, res) => {
  try {
    let query = {};
    const { search, categoryId } = req.query;
    
    if (search) query.title = { $regex: search, $options: 'i' };
    if (categoryId) query.categoryId = categoryId;
    
    const services = await Service.find(query).populate('userId', 'name avatar').populate('categoryId', 'name');
    res.json(services);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMyServices = async (req, res) => {
  try {
    const services = await Service.find({ userId: req.user.id }).populate('categoryId', 'name');
    res.json(services);
  } catch (error) {
     res.status(500).json({ message: error.message });
  }
};

const createService = async (req, res) => {
  const { title, description, categoryId } = req.body;
  try {
    const service = await Service.create({
      title, description, categoryId, userId: req.user.id
    });
    res.status(201).json(service);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) return res.status(404).json({ message: 'Service not found' });
    
    if (service.userId.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to update this service' });
    }
    
    service.title = req.body.title || service.title;
    service.description = req.body.description || service.description;
    service.categoryId = req.body.categoryId || service.categoryId;

    const updatedService = await service.save();
    res.json(updatedService);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) return res.status(404).json({ message: 'Service not found' });
    
    if (service.userId.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this service' });
    }

    await service.deleteOne();
    res.json({ message: 'Service removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const toggleServiceStatus = async (req, res) => {
  const { status } = req.body; // 'active' or 'inactive'
  try {
    const service = await Service.findById(req.params.id);
    if (!service) return res.status(404).json({ message: 'Service not found' });
    service.status = status;
    const updatedService = await service.save();
    res.json(updatedService);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getServices, getMyServices, createService, updateService, deleteService, toggleServiceStatus };
