const express = require("express");
const router = express.Router();
const User = require("../models/User");

// Get current user's profile
router.get("/profile/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: "Error fetching profile" });
  }
});

// Update username and language
router.put("/profile/:id", async (req, res) => {
  const { username, language } = req.body;
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { username, language },
      { new: true }
    ).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json({ message: "Profile updated", user });
  } catch (err) {
    res.status(500).json({ error: "Error updating profile" });
  }
});

module.exports = router;
