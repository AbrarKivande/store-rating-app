const prisma = require("../config/prisma");

// @desc    Add new store
// @route   POST /api/stores
// @access  Private/Admin
exports.createStore = async (req, res) => {
  try {
    const { name, email, address, ownerId } = req.body;

    // Ensure the owner exists and is a Store Owner
    const owner = await prisma.user.findUnique({ where: { id: ownerId } });
    if (!owner || owner.role !== "OWNER") {
      return res.status(400).json({ message: "Invalid Store Owner ID" });
    }

    const store = await prisma.store.create({
      data: {
        name,
        email,
        address,
        ownerId,
      },
    });

    res.status(201).json(store);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

// @desc    Get all stores
// @route   GET /api/stores
// @access  Private
exports.getStores = async (req, res) => {
  try {
    const { search } = req.query;
    
    let whereClause = {};
    if (search) {
      whereClause = {
        OR: [
          { name: { contains: search, mode: 'insensitive' } },
          { address: { contains: search, mode: 'insensitive' } },
        ],
      };
    }

    const stores = await prisma.store.findMany({
      where: whereClause,
      include: {
        ratings: true,
      },
    });

    // Calculate overall rating and find user's submitted rating
    const storesWithRatings = stores.map((store) => {
      const totalRatings = store.ratings.length;
      const overallRating = totalRatings > 0 
        ? store.ratings.reduce((acc, curr) => acc + curr.rating, 0) / totalRatings 
        : 0;

      let userRating = null;
      if (req.user) {
        const userRatingObj = store.ratings.find(r => r.userId === req.user.id);
        if (userRatingObj) {
          userRating = userRatingObj.rating;
        }
      }

      // Remove the raw ratings array to save bandwidth
      const { ratings, ...storeData } = store;

      return {
        ...storeData,
        overallRating,
        userRating,
        totalRatings
      };
    });

    res.status(200).json(storesWithRatings);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};
