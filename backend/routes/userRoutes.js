const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");

const roleAuth = require("../middleware/roleAuth");

const {
  getStores,
  submitRating,
  updateRating,
  changePassword
} = require("../controllers/userController");

// Get All Stores
router.get(
  "/stores",
  auth,
  roleAuth("USER"),
  getStores
);

// Submit Rating
router.post(
  "/rating",
  auth,
  roleAuth("USER"),
  submitRating
);

// Update Rating
router.put(
  "/rating/:id",
  auth,
  roleAuth("USER"),
  updateRating
);

// Change Password
router.put(
  "/change-password",
  auth,
  roleAuth("USER"),
  changePassword
);

module.exports = router;