const express = require("express");
const { submitRating } = require("../controllers/ratingController");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.route("/")
  .post(protect, authorize("USER"), submitRating);

module.exports = router;
