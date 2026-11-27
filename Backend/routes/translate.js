// routes/translate.js
const express = require("express");
const translateText = require("../utils/translatetext");

const router = express.Router();

// POST /translate
// Body: { text, sourceLang, targetLang }
router.post("/", async (req, res) => {
  const { text, sourceLang, targetLang } = req.body;

  if (!text || !sourceLang || !targetLang) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    const translated = await translateText(text, sourceLang, targetLang);
    res.json({ translatedText: translated });
  } catch (err) {
    res.status(500).json({ error: err.message || "Translation error" });
  }
});

module.exports = router;
