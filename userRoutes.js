const express = require("express");

const {
  getProfile,
  getAllUsers,
  deleteUser,
  makeAdmin
} = require("../controllers/userController");

const {
  protect,
  adminOnly
} = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/profile", protect, getProfile);

router.get("/users", protect, adminOnly, getAllUsers);

router.delete("/users/:id", protect, adminOnly, deleteUser);

router.put("/users/:id/make-admin", protect, adminOnly, makeAdmin);

module.exports = router;