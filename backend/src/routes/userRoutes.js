const express = require("express");
const { createUser, getUsers, changePassword } = require("../controllers/userController");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.route("/")
  .post(protect, authorize("ADMIN"), createUser)
  .get(protect, authorize("ADMIN"), getUsers);

router.put("/change-password", protect, changePassword);

module.exports = router;
