const prisma = require('../config/db');

/**
 * Submit a rating for a store (or update if already exists)
 */
const submitRating = async ({ userId, storeId, ratingValue }) => {
  const parsedUserId = parseInt(userId, 10);
  const parsedStoreId = parseInt(storeId, 10);
  const parsedRating = parseInt(ratingValue, 10);

  if (parsedRating < 1 || parsedRating > 5) {
    const error = new Error('Rating value must be between 1 and 5.');
    error.statusCode = 400;
    throw error;
  }

  const store = await prisma.store.findUnique({
    where: { id: parsedStoreId }
  });

  if (!store) {
    const error = new Error('Store not found.');
    error.statusCode = 404;
    throw error;
  }

  const rating = await prisma.rating.upsert({
    where: {
      user_id_store_id: {
        user_id: parsedUserId,
        store_id: parsedStoreId
      }
    },
    update: {
      rating_value: parsedRating
    },
    create: {
      user_id: parsedUserId,
      store_id: parsedStoreId,
      rating_value: parsedRating
    }
  });

  return rating;
};

/**
 * Modify user's existing rating by rating ID
 */
const updateRating = async ({ userId, ratingId, ratingValue }) => {
  const parsedUserId = parseInt(userId, 10);
  const parsedRatingId = parseInt(ratingId, 10);
  const parsedRating = parseInt(ratingValue, 10);

  if (parsedRating < 1 || parsedRating > 5) {
    const error = new Error('Rating value must be between 1 and 5.');
    error.statusCode = 400;
    throw error;
  }

  const existingRating = await prisma.rating.findUnique({
    where: { id: parsedRatingId }
  });

  if (!existingRating) {
    const error = new Error('Rating record not found.');
    error.statusCode = 404;
    throw error;
  }

  if (existingRating.user_id !== parsedUserId) {
    const error = new Error('Forbidden. You can only modify your own rating.');
    error.statusCode = 403;
    throw error;
  }

  const updatedRating = await prisma.rating.update({
    where: { id: parsedRatingId },
    data: { rating_value: parsedRating }
  });

  return updatedRating;
};

module.exports = {
  submitRating,
  updateRating
};
