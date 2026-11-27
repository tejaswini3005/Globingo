// // utils/translatetext.js
// const axios = require("axios");

// const translateText = async (text, sourceLang, targetLang) => {
//   try {
//     const response = await axios.post("https://libretranslate.com/translate", {
//       q: text,
//       source: sourceLang,
//       target: targetLang,
//       format: "text"
//     }, {
//       headers: { "Content-Type": "application/json" }
//     });

//     return response.data.translatedText;
//   } catch (error) {
//     console.error("Translation error:", error.message);
//     throw new Error("Translation failed");
//   }
// };

// module.exports = translateText;


const axios = require("axios");

const translateText = async (text, sourceLang, targetLang) => {
  try {
    console.log("🔄 Translating with LibreTranslate:", {
      text,
      sourceLang,
      targetLang,
    });

    const response = await axios.post(
      "https://libretranslate.de/translate"
,
      {
        q: text,
        source: sourceLang,
        target: targetLang,
        format: "text",
      },
      {
        headers: { "Content-Type": "application/json" },
      }
    );

    return response.data.translatedText;
  } catch (error) {
    console.error("Translation error:", error.response?.data || error.message);
    throw new Error("Translation failed");
  }
};

module.exports = translateText;
