const prisma = require("../config/prisma");

// @desc    Get Admin Dashboard Stats
// @route   GET /api/dashboard/admin
// @access  Private/Admin
exports.getAdminDashboard = async (req, res) => {
  try {
    const totalUsers = await prisma.user.count();
    const totalStores = await prisma.store.count();
    const totalRatings = await prisma.rating.count();

    res.status(200).json({
      totalUsers,
      totalStores,
      totalRatings,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

// @desc    Get Owner Dashboard Stats
// @route   GET /api/dashboard/owner
// @access  Private/Owner
exports.getOwnerDashboard = async (req, res) => {
  try {
    const ownerId = req.user.id;

    // Get all stores owned by this user
    const stores = await prisma.store.findMany({
      where: { ownerId },
      include: {
        ratings: {
          include: {
            user: {
              select: { id: true, name: true, email: true },
            },
          },
        },
      },
    });

    // Format data for response
    const dashboardData = stores.map((store) => {
      const totalRatings = store.ratings.length;
      const averageRating = totalRatings > 0
        ? store.ratings.reduce((acc, curr) => acc + curr.rating, 0) / totalRatings
        : 0;

      // Extract users who rated
      const raters = store.ratings.map((rating) => ({
        userId: rating.user.id,
        name: rating.user.name,
        email: rating.user.email,
        rating: rating.rating,
      }));

      return {
        storeId: store.id,
        storeName: store.name,
        averageRating,
        totalRatings,
        raters,
      };
    });

    res.status(200).json(dashboardData);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};
