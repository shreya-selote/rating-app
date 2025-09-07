
const Store = require("../models/Store");
const User = require("../models/User");

exports.getStores = async (req, res) => {
  try {
    const stores = await Store.findAll({ include: [{ model: User, as: "owner" }] });
    res.json(stores);
  } catch (err) {
    console.error("getStores error:", err);
    res.status(500).json({ message: "Failed to fetch stores" });
  }
};

exports.addStore = async (req, res) => {
  try {
    const { name, address, email, ownerId } = req.body;

    if (!name || !address || !email) {
      return res.status(400).json({ message: "Name, address and email are required" });
    }

    const store = await Store.create({
      name,
      address,
      email,
      ownerId: ownerId || null,
    });

    res.status(201).json(store);
  } catch (err) {
    console.error("addStore error:", err);
    res.status(500).json({ message: "Failed to add store", error: err.message });
  }
};

exports.deleteStore = async (req, res) => {
  try {
    const store = await Store.findByPk(req.params.id);
    if (!store) return res.status(404).json({ message: "Store not found" });

    await store.destroy();
    res.json({ message: "Store deleted successfully" });
  } catch (err) {
    console.error("deleteStore error:", err);
    res.status(500).json({ message: "Failed to delete store" });
  }
};
