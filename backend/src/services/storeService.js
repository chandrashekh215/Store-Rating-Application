const prisma = require('../config/db');

/**
 * List stores for Normal User view with average ratings and current user's rating
 */
const getStoresForUser = async ({ page = 1, limit = 10, sortBy = 'name', order = 'asc', name, address }, currentUserId = null) => {
  const p = Math.max(1, parseInt(page, 10) || 1);
  const l = Math.max(1, parseInt(limit, 10) || 10);
  const skip = (p - 1) * l;

  const where = {};
  if (name) where.name = { contains: name };
  if (address) where.address = { contains: address };

  const validSortFields = ['id', 'name', 'address', 'created_at'];
  const sortField = validSortFields.includes(sortBy) ? sortBy : 'name';
  const sortOrder = order && order.toLowerCase() === 'desc' ? 'desc' : 'asc';

  const [stores, total] = await Promise.all([
    prisma.store.findMany({
      where,
      skip,
      take: l,
      orderBy: { [sortField]: sortOrder },
      include: {
        ratings: true
      }
    }),
    prisma.store.count({ where })
  ]);

  const parsedUserId = currentUserId ? parseInt(currentUserId, 10) : null;

  const formattedStores = stores.map(store => {
    const totalRatings = store.ratings.length;
    const averageRating = totalRatings > 0
      ? parseFloat((store.ratings.reduce((acc, curr) => acc + curr.rating_value, 0) / totalRatings).toFixed(2))
      : 0;

    let userRating = null;
    if (parsedUserId) {
      const existingRating = store.ratings.find(r => r.user_id === parsedUserId);
      if (existingRating) {
        userRating = {
          id: existingRating.id,
          rating_value: existingRating.rating_value,
          updated_at: existingRating.updated_at
        };
      }
    }

    return {
      id: store.id,
      name: store.name,
      email: store.email,
      address: store.address,
      averageRating,
      totalRatings,
      userRating
    };
  });

  return {
    stores: formattedStores,
    total,
    page: p,
    limit: l,
    totalPages: Math.ceil(total / l)
  };
};

module.exports = {
  getStoresForUser
};
