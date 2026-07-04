const express = require("express");
const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/user", protect, (req, res) => {
  res.json({
    message: "Welcome User Dashboard",
    user: req.user
  });
});

router.get("/admin", protect, adminOnly, (req, res) => {
  res.json({
    message: "Welcome Admin Dashboard"
  });
});

module.exports = router;