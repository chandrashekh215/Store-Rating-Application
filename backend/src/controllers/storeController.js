const storeService = require('../services/storeService');

const getStores = async (req, res, next) => {
  try {
    const currentUserId = req.user ? req.user.id : null;
    const result = await storeService.getStoresForUser(req.query, currentUserId);
    res.status(200).json({
      success: true,
      data: result
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getStores
};
