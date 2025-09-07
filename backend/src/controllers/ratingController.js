const Rating = require("../models/Rating");

// Submit a rating
exports.submitRating = async (req, res) => {
  const { store_id, rating, comment } = req.body;
  const user_id = req.user.id; // comes from authMiddleware

  try {
    const newRating = await Rating.create({
      user_id,
      store_id,
      rating,
      comment: comment || null,
    });
    res.status(201).json(newRating);
  } catch (err) {
    console.error("submitRating error:", err);
    res.status(500).json({ message: "Failed to submit rating", error: err.message });
  }
};

// Get ratings for a store
exports.getRatingsForStore = async (req, res) => {
  const { storeId } = req.params;

  try {
    const ratings = await Rating.findAll({ where: { store_id: storeId } });
    res.json(ratings);
  } catch (err) {
    console.error("getRatingsForStore error:", err);
    res.status(500).json({ message: "Failed to fetch ratings", error: err.message });
  }
};
