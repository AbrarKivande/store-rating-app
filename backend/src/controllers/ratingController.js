const prisma = require("../config/prisma");

// @desc    Submit or Modify Rating
// @route   POST /api/ratings
// @access  Private/USER
exports.submitRating = async (req, res) => {
  try {
    const { storeId, rating } = req.body;
    const userId = req.user.id;

    if (rating < 1 || rating > 5) {
      return res.status(400).json({ message: "Rating must be between 1 and 5" });
    }

    // Check if store exists
    const store = await prisma.store.findUnique({ where: { id: storeId } });
    if (!store) {
      return res.status(404).json({ message: "Store not found" });
    }

    // Upsert rating (create if not exists, update if exists)
    const newRating = await prisma.rating.upsert({
      where: {
        userId_storeId: {
          userId,
          storeId,
        },
      },
      update: {
        rating,
      },
      create: {
        userId,
        storeId,
        rating,
      },
    });

    res.status(200).json(newRating);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};
