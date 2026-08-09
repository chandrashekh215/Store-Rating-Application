const bcrypt = require('bcryptjs');
const prisma = require('../config/db');
const { sanitizeUser } = require('./authService');

/**
 * Admin Dashboard aggregate stats
 */
const getDashboardStats = async () => {
  const [totalUsers, totalStores, totalRatings] = await Promise.all([
    prisma.user.count(),
    prisma.store.count(),
    prisma.rating.count()
  ]);

  return {
    totalUsers,
    totalStores,
    totalRatings
  };
};

/**
 * Admin create user (Admin, Normal User, or Store Owner)
 */
const createUserByAdmin = async ({ name, email, password, address, role }) => {
  const existingUser = await prisma.user.findUnique({
    where: { email }
  });

  if (existingUser) {
    const error = new Error('Email is already registered.');
    error.statusCode = 409;
    throw error;
  }

  const salt = await bcrypt.genSalt(10);
  const password_hash = await bcrypt.hash(password, salt);

  const user = await prisma.user.create({
    data: {
      name,
      email,
      password_hash,
      address,
      role
    }
  });

  return sanitizeUser(user);
};

/**
 * Admin create store
 */
const createStoreByAdmin = async ({ name, email, address, owner_id }) => {
  let parsedOwnerId = null;

  if (owner_id) {
    parsedOwnerId = parseInt(owner_id, 10);
    const owner = await prisma.user.findUnique({
      where: { id: parsedOwnerId }
    });

    if (!owner) {
      const error = new Error('Specified owner user was not found.');
      error.statusCode = 404;
      throw error;
    }

    if (owner.role !== 'store_owner') {
      const error = new Error('Specified user must have the "store_owner" role.');
      error.statusCode = 400;
      throw error;
    }

    const existingOwnedStore = await prisma.store.findUnique({
      where: { owner_id: parsedOwnerId }
    });

    if (existingOwnedStore) {
      const error = new Error('This Store Owner is already assigned to another store.');
      error.statusCode = 409;
      throw error;
    }
  }

  const store = await prisma.store.create({
    data: {
      name,
      email,
      address,
      owner_id: parsedOwnerId
    },
    include: {
      owner: {
        select: {
          id: true,
          name: true,
          email: true,
          role: true
        }
      }
    }
  });

  return store;
};

/**
 * List users with filtering, sorting, pagination
 */
const getUsersList = async ({ page = 1, limit = 10, sortBy = 'created_at', order = 'desc', name, email, address, role }) => {
  const p = Math.max(1, parseInt(page, 10) || 1);
  const l = Math.max(1, parseInt(limit, 10) || 10);
  const skip = (p - 1) * l;

  const where = {};
  if (name) where.name = { contains: name };
  if (email) where.email = { contains: email };
  if (address) where.address = { contains: address };
  if (role) where.role = role;

  const validSortFields = ['id', 'name', 'email', 'address', 'role', 'created_at'];
  const sortField = validSortFields.includes(sortBy) ? sortBy : 'created_at';
  const sortOrder = order && order.toLowerCase() === 'asc' ? 'asc' : 'desc';

  const [users, total] = await Promise.all([
    prisma.user.findMany({
      where,
      skip,
      take: l,
      orderBy: { [sortField]: sortOrder },
      select: {
        id: true,
        name: true,
        email: true,
        address: true,
        role: true,
        created_at: true,
        updated_at: true
      }
    }),
    prisma.user.count({ where })
  ]);

  return {
    users,
    total,
    page: p,
    limit: l,
    totalPages: Math.ceil(total / l)
  };
};

/**
 * Get user by ID (with store details & average rating if store owner)
 */
const getUserById = async (id) => {
  const parsedId = parseInt(id, 10);
  const user = await prisma.user.findUnique({
    where: { id: parsedId },
    select: {
      id: true,
      name: true,
      email: true,
      address: true,
      role: true,
      created_at: true,
      updated_at: true
    }
  });

  if (!user) {
    const error = new Error('User not found.');
    error.statusCode = 404;
    throw error;
  }

  let storeDetails = null;

  if (user.role === 'store_owner') {
    const store = await prisma.store.findUnique({
      where: { owner_id: parsedId },
      include: {
        ratings: true
      }
    });

    if (store) {
      const totalRatings = store.ratings.length;
      const averageRating = totalRatings > 0
        ? parseFloat((store.ratings.reduce((acc, curr) => acc + curr.rating_value, 0) / totalRatings).toFixed(2))
        : 0;

      storeDetails = {
        id: store.id,
        name: store.name,
        email: store.email,
        address: store.address,
        averageRating,
        totalRatings
      };
    }
  }

  return {
    ...user,
    storeDetails
  };
};

/**
 * Admin list stores with average ratings, owner details, filtering, sorting, pagination
 */
const getAdminStoresList = async ({ page = 1, limit = 10, sortBy = 'name', order = 'asc', name, email, address }) => {
  const p = Math.max(1, parseInt(page, 10) || 1);
  const l = Math.max(1, parseInt(limit, 10) || 10);
  const skip = (p - 1) * l;

  const where = {};
  if (name) where.name = { contains: name };
  if (email) where.email = { contains: email };
  if (address) where.address = { contains: address };

  const validSortFields = ['id', 'name', 'email', 'address', 'created_at'];
  const sortField = validSortFields.includes(sortBy) ? sortBy : 'name';
  const sortOrder = order && order.toLowerCase() === 'desc' ? 'desc' : 'asc';

  const [stores, total] = await Promise.all([
    prisma.store.findMany({
      where,
      skip,
      take: l,
      orderBy: { [sortField]: sortOrder },
      include: {
        owner: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        ratings: true
      }
    }),
    prisma.store.count({ where })
  ]);

  const formattedStores = stores.map(store => {
    const totalRatings = store.ratings.length;
    const averageRating = totalRatings > 0
      ? parseFloat((store.ratings.reduce((acc, curr) => acc + curr.rating_value, 0) / totalRatings).toFixed(2))
      : 0;

    return {
      id: store.id,
      name: store.name,
      email: store.email,
      address: store.address,
      owner: store.owner,
      averageRating,
      totalRatings,
      created_at: store.created_at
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
  getDashboardStats,
  createUserByAdmin,
  createStoreByAdmin,
  getUsersList,
  getUserById,
  getAdminStoresList
};
