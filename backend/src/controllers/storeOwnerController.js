const storeOwnerService = require('../services/storeOwnerService');

const getDashboard = async (req, res, next) => {
  try {
    const dashboard = await storeOwnerService.getStoreOwnerDashboard(req.user.id);
    res.status(200).json({
      success: true,
      data: dashboard
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboard
};
