
const express = require("express");
const router = express.Router();
const storeController = require("../controllers/storeController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.get("/", storeController.getStores);

router.post(
  "/",
  authMiddleware,
  roleMiddleware(["owner", "admin"]),
  storeController.createStore
);

module.exports = router;
