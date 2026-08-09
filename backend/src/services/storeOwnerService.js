const prisma = require('../config/db');

/**
 * Get Dashboard details for Store Owner
 */
const getStoreOwnerDashboard = async (ownerUserId) => {
  const parsedOwnerId = parseInt(ownerUserId, 10);

  const store = await prisma.store.findUnique({
    where: { owner_id: parsedOwnerId },
    include: {
      ratings: {
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
              address: true
            }
          }
        },
        orderBy: {
          updated_at: 'desc'
        }
      }
    }
  });

  if (!store) {
    return {
      hasStore: false,
      message: 'No store currently assigned to your store owner account.',
      store: null,
      averageRating: 0,
      totalRatings: 0,
      raters: []
    };
  }

  const totalRatings = store.ratings.length;
  const averageRating = totalRatings > 0
    ? parseFloat((store.ratings.reduce((acc, curr) => acc + curr.rating_value, 0) / totalRatings).toFixed(2))
    : 0;

  const raters = store.ratings.map(r => ({
    rating_id: r.id,
    user_id: r.user.id,
    user_name: r.user.name,
    user_email: r.user.email,
    rating_value: r.rating_value,
    date: r.updated_at
  }));

  return {
    hasStore: true,
    store: {
      id: store.id,
      name: store.name,
      email: store.email,
      address: store.address
    },
    averageRating,
    totalRatings,
    raters
  };
};

module.exports = {
  getStoreOwnerDashboard
};
