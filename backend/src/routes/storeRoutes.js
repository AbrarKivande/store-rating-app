const express = require("express");
const { createStore, getStores } = require("../controllers/storeController");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.route("/")
  .post(protect, authorize("ADMIN"), createStore)
  .get(protect, getStores);

module.exports = router;
