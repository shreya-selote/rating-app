const express = require("express");
const router = express.Router();
const ratingController = require("../controllers/ratingController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/submit", authMiddleware, ratingController.submitRating);

router.get("/:storeId", ratingController.getRatingsForStore);

module.exports = router;
