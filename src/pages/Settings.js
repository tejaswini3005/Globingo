// Settings.js
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../layouts/Layout";
import "../styles/settings.css";

const Settings = () => {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [autoTranslate, setAutoTranslate] = useState(true);
  const [fontSize, setFontSize] = useState("medium");


  useEffect(() => {
    document.body.setAttribute("data-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  return (
    <Layout>
      <div className="back-button-container">
        <button onClick={() => navigate(-1)} className="back-button">
          ← Back
        </button>
      </div>

      <div className="page-container">
        <h1 className="page-title">Settings</h1>
        <p>Adjust your app preferences.</p>

        <section className="settings-options">
          <label>
            <input
              type="checkbox"
              checked={darkMode}
              onChange={() => setDarkMode(!darkMode)}
            />
            Enable dark mode
          </label>

          <label>
            <input
              type="checkbox"
              checked={notifications}
              onChange={() => setNotifications(!notifications)}
            />
            Receive system notifications
          </label>

          <label>
            <input
              type="checkbox"
              checked={autoTranslate}
              onChange={() => setAutoTranslate(!autoTranslate)}
            />
            Auto-translate incoming messages
          </label>

          <label>
            Font Size:
            <select
              value={fontSize}
              onChange={(e) => setFontSize(e.target.value)}
              className="font-select"
            >
              <option value="small">Small</option>
              <option value="medium">Medium</option>
              <option value="large">Large</option>
            </select>
          </label>
{/* 
          <label className="socket-status">
            Socket Status: <span className={socketStatus === 'Live' ? 'live' : 'offline'}>{socketStatus}</span>
          </label> */}

          <button className="logout-button" onClick={() => navigate("/login")}>Logout</button>
        </section>
      </div>
    </Layout>
  );
};

export default Settings;