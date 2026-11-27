import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { BarChart2, MessageCircle, Languages as LangIcon } from "lucide-react";
import ChatSidebar from "../components/ChatSideBar";
import Navbar from "../components/Navbar";
import "../styles/userStats.css";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const UserStats = () => {
  const [stats, setStats] = useState(null);
  const [languageMap, setLanguageMap] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const user = sessionStorage.getItem("user");
    if (!user) {
      toast.warning("User ID missing. Cannot fetch statistics.");
      navigate("/login");
      return;
    }

    const userId = JSON.parse(user).id;

    const fetchStatsAndLanguages = async () => {
      try {
        const [statsRes, langsRes] = await Promise.all([
          axios.get(`http://localhost:5002/stats/user/${userId}`),
          axios.get("https://libretranslate.com/languages"),
        ]);

        setStats(statsRes.data || {});
        const map = {};
        langsRes.data?.forEach((lang) => {
          map[lang.code] = lang.name;
        });
        setLanguageMap(map);
      } catch (err) {
        console.error("❌ Failed to fetch stats or languages:", err);
        toast.error("Failed to load user statistics.");
      }
    };

    fetchStatsAndLanguages();
  }, [navigate]);

  if (!stats) {
    return (
      <div className="userstats-loading">
        <Navbar />
        <div className="loading-msg">
          <h2>📊 Loading your statistics...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="userstats-wrapper">
      <Navbar />
      <div className="userstats-container">
        <ChatSidebar />
        <div className="userstats-content">
          <h2 className="userstats-title">Your Statistics</h2>

          <div className="stats-grid">
            <div className="stats-card">
              <MessageCircle size={36} className="stats-icon" />
              <h3>Total Messages</h3>
              <p>{stats.totalMessages || 0}</p>
            </div>

            <div className="stats-card">
              <LangIcon size={36} className="stats-icon" />
              <h3>Languages Used</h3>
              <p>
                {Array.isArray(stats.languagesUsed) && stats.languagesUsed.length > 0
                  ? stats.languagesUsed.map((code) => languageMap[code] || code).join(", ")
                  : "No data"}
              </p>
            </div>

            <div className="stats-card">
              <BarChart2 size={36} className="stats-icon" />
              <h3>Active Rooms</h3>
              <p>{stats.activeRoomsCount || 0} Chat Rooms Participated</p>
            </div>
          </div>

          <div className="userstats-chart-section">
            <h3>Language Usage Overview</h3>
            {Array.isArray(stats.languageUsage) && stats.languageUsage.length > 0 ? (
              <ul>
                {stats.languageUsage.map((item, index) => (
                  <li key={index}>
                    {languageMap[item.language] || item.language}: {item.count} time
                    {item.count > 1 ? "s" : ""}
                  </li>
                ))}
              </ul>
            ) : (
              <p>No language usage data available.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserStats;
