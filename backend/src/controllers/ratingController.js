const ratingService = require('../services/ratingService');

const submitRating = async (req, res, next) => {
  try {
    const { store_id, rating_value } = req.body;
    const rating = await ratingService.submitRating({
      userId: req.user.id,
      storeId: store_id,
      ratingValue: rating_value
    });
    res.status(201).json({
      success: true,
      message: 'Rating submitted successfully.',
      data: rating
    });
  } catch (error) {
    next(error);
  }
};

const updateRating = async (req, res, next) => {
  try {
    const ratingId = req.params.id;
    const { rating_value } = req.body;
    const rating = await ratingService.updateRating({
      userId: req.user.id,
      ratingId,
      ratingValue: rating_value
    });
    res.status(200).json({
      success: true,
      message: 'Rating updated successfully.',
      data: rating
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  submitRating,
  updateRating
};
