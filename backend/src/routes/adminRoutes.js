const express = require("express");
const router = express.Router();

const User = require("../models/User");
const Store = require("../models/Store");
const Rating = require("../models/Rating");

// Middlewares
const authMiddleware = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

// ===================
// Dashboard Stats
// ===================
router.get("/stats", authMiddleware, adminOnly, async (req, res) => {
  try {
    const usersCount = await User.count();
    const storesCount = await Store.count();
    const ratingsCount = await Rating.count();

    res.json({ usersCount, storesCount, ratingsCount });
  } catch (err) {
    console.error("Admin stats error:", err);
    res.status(500).json({ message: "Failed to fetch admin stats" });
  }
});

// ===================
// Manage Stores
// ===================

// Get all stores
router.get("/stores", authMiddleware, adminOnly, async (req, res) => {
  try {
    const stores = await Store.findAll();
    res.json(stores);
  } catch (err) {
    console.error("Fetch stores error:", err);
    res.status(500).json({ message: "Failed to fetch stores" });
  }
});

// Add a store
router.post("/stores", authMiddleware, adminOnly, async (req, res) => {
  try {
    const { name, address, email, ownerId } = req.body;

    if (!name || !address || !email) {
      return res.status(400).json({ message: "Name, address and email are required" });
    }

    const newStore = await Store.create({
      name,
      address,
      email,
      owner_id: ownerId || null,
    });

    res.status(201).json(newStore);
  } catch (err) {
    console.error("Add store error:", err);
    res.status(500).json({ message: "Failed to add store" });
  }
});

// Delete a store
router.delete("/stores/:id", authMiddleware, adminOnly, async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Store.destroy({ where: { id } });

    if (!deleted) {
      return res.status(404).json({ message: "Store not found" });
    }

    res.json({ message: "Store deleted successfully" });
  } catch (err) {
    console.error("Delete store error:", err);
    res.status(500).json({ message: "Failed to delete store" });
  }
});

// ===================
// Manage Users
// ===================

// GET all users
router.get("/users", authMiddleware, adminOnly, async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: ["id", "name", "email", "role", "created_at"], // ✅ match DB column names
      order: [["id", "ASC"]],
    });
    res.json(users);
  } catch (err) {
    console.error("Fetch users error:", err);
    res.status(500).json({ message: "Failed to fetch users", error: err.message });
  }
});

// UPDATE user role
router.put("/users/:id", authMiddleware, adminOnly, async (req, res) => {
  try {
    const { role } = req.body;
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.role = role;
    await user.save();
    res.json(user);
  } catch (err) {
    console.error("Update role error:", err);
    res.status(500).json({ message: "Failed to update role" });
  }
});

// DELETE user
router.delete("/users/:id", authMiddleware, adminOnly, async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    await user.destroy();
    res.json({ message: "User deleted" });
  } catch (err) {
    console.error("Delete user error:", err);
    res.status(500).json({ message: "Failed to delete user" });
  }
});


module.exports = router;
