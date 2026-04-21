const User = require('../models/User');
const Service = require('../models/Service');
const Request = require('../models/Request');

const getDashboardStats = async (req, res) => {
  try {
    const usersAgg = await User.aggregate([{ $count: 'count' }]);
    const servicesAgg = await Service.aggregate([{ $count: 'count' }]);
    const requestsAgg = await Request.aggregate([{ $count: 'count' }]);

    res.json({
      totalUsers: usersAgg[0] ? usersAgg[0].count : 0,
      totalServices: servicesAgg[0] ? servicesAgg[0].count : 0,
      totalRequests: requestsAgg[0] ? requestsAgg[0].count : 0,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getDashboardStats };
