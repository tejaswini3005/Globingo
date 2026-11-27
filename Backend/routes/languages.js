const express = require("express");
const router = express.Router();
const axios = require("axios");

router.get("/list", async (req, res) => {
  try {
    const response = await axios.get("https://libretranslate.com/languages");
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch languages" });
  }
});

module.exports = router;
