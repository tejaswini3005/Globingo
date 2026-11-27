const Chat = require("../models/Chat");
 // if rooms exist
const User = require("../models/User");

const getUserStats = async (req, res) => {
  const { userId } = req.params;

  try {
    const messages = await Chat.find({ senderId: userId });
    const totalMessages = messages.length;

    const languageUsageMap = {};
    messages.forEach(msg => {
      const lang = msg.languageTo || "unknown";
      languageUsageMap[lang] = (languageUsageMap[lang] || 0) + 1;
    });

    const languagesUsed = Object.keys(languageUsageMap);
    const languageUsage = Object.entries(languageUsageMap).map(([lang, count]) => ({
      language: lang,
      count
    }));

    const activeRoomIds = [...new Set(messages.map(msg => msg.roomId))];
    const activeRoomsCount = activeRoomIds.length;

    res.json({
      totalMessages,
      languagesUsed,
      languageUsage,
      activeRoomsCount,
    });
  } catch (err) {
    console.error("Error fetching user stats:", err);
    res.status(500).json({ error: "Failed to fetch stats" });
  }
};
module.exports = { getUserStats };
