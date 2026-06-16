const express = require("express");
const { getAdminDashboard, getOwnerDashboard } = require("../controllers/dashboardController");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/admin", protect, authorize("ADMIN"), getAdminDashboard);
router.get("/owner", protect, authorize("OWNER"), getOwnerDashboard);

module.exports = router;
