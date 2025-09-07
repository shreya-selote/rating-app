const Store = require("../models/Store");

// Get all stores
exports.getStores = async (req, res) => {
  try {
    const stores = await Store.findAll();
    res.json(stores);
  } catch (err) {
    console.error("Error fetching stores:", err);
    res.status(500).json({ message: "Failed to fetch stores" });
  }
};

// Create a new store
exports.createStore = async (req, res) => {
  try {
    const { name, address, email, owner_id } = req.body;

    if (!name || !address || !email) {
      return res.status(400).json({ message: "Name, address and email are required" });
    }

    const newStore = await Store.create({
      name,
      address,
      email,
      owner_id: owner_id || null,
    });

    res.status(201).json(newStore);
  } catch (err) {
    console.error("Error creating store:", err);
    res.status(500).json({ message: "Failed to create store" });
  }
};
