const express =
require("express");

const router =
express.Router();

const auth =
require("../middleware/auth");

const roleAuth =
require("../middleware/roleAuth");

const {
 dashboard
} =
require("../controllers/ownerController");

router.get(
 "/dashboard",
 auth,
 roleAuth("OWNER"),
 dashboard
);

module.exports = router;