// const express = require("express");
// const router = express.Router();

// const auth = require("../middleware/auth");
// const roleAuth = require("../middleware/roleAuth");

// const {
//   dashboard,
//   addUser,
//   addStore,
//   getUsers,
//   getStores,
// } = require("../controllers/adminController");

// // Dashboard
// router.get(
//   "/dashboard",
//   auth,
//   roleAuth("ADMIN"),
//   dashboard
// );

// // Add User
// router.post(
//   "/add-user",
//   auth,
//   roleAuth("ADMIN"),
//   addUser
// );

// // Add Store
// router.post(
//   "/add-store",
//   auth,
//   roleAuth("ADMIN"),
//   addStore
// );

// // Get All Users
// router.get(
//   "/users",
//   auth,
//   roleAuth("ADMIN"),
//   getUsers
// );

// // Get All Stores
// router.get(
//   "/stores",
//   auth,
//   roleAuth("ADMIN"),
//   getStores
// );

// module.exports = router;

const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const roleAuth = require("../middleware/roleAuth");
const { validateAddUser, validateAddStore } = require("../middleware/validation");

const {
  dashboard,
  addUser,
  addStore,
  getUsers,
  getStores,
  getUserById,
  updateStore,
  deleteStore
} = require("../controllers/adminController");

// Dashboard
router.get(
  "/dashboard",
  auth,
  roleAuth("ADMIN"),
  dashboard
);

// Add User
router.post(
  "/add-user",
  auth,
  roleAuth("ADMIN"),
  validateAddUser,
  addUser
);

// Add Store
router.post(
  "/add-store",
  auth,
  roleAuth("ADMIN"),
  validateAddStore,
  addStore
);

// Get All Users
router.get(
  "/users",
  auth,
  roleAuth("ADMIN"),
  getUsers
);

// Get User By ID
router.get(
  "/user/:id",
  auth,
  roleAuth("ADMIN"),
  getUserById
);

// Get All Stores
router.get(
  "/stores",
  auth,
  roleAuth("ADMIN"),
  getStores
);

// Update Store
router.put(
  "/store/:id",
  auth,
  roleAuth("ADMIN"),
  updateStore
);

// Delete Store
router.delete(
  "/store/:id",
  auth,
  roleAuth("ADMIN"),
  deleteStore
);

module.exports = router;