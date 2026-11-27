import React, { useState, useEffect } from "react";
//import { useNavigate } from "react-router-dom";
import Layout from "../layouts/Layout";
import "../styles/languages.css";
import axios from "axios";

const Languages = ({ onSelectLanguage }) => {
//const navigate = useNavigate();

  const [languages, setLanguages] = useState([]); // ✅ Renamed
  const [selectedLanguage, setSelectedLanguage] = useState(""); // ✅ Renamed
  const [message, setMessage] = useState(""); // ✅ Added message state

  useEffect(() => {
    const fetchLanguage = async () => {
      try {
        const response = await axios.get("https://libretranslate.com/languages");
        setLanguages(response.data);
      } catch (error) {
        console.log("Error in fetching language", error);
      }
    };

    fetchLanguage(); // ✅ Now properly called inside useEffect
  }, []);

  const handleSave = () => {
    setTimeout(() => {
      setMessage(
        `Your chat language has been set to ${
          languages.find((l) => l.code === selectedLanguage)?.name || selectedLanguage
        }.`
      );

      if (onSelectLanguage) {
        onSelectLanguage(selectedLanguage);
      }
    }, 500);
  };

  return (
    <Layout>
  

      <div className="page-container">
        <h1 className="page-title">Languages</h1>
        <p>Select your preferred language for chatting and auto-translation.</p>

        <section className="language-selection">
          <label htmlFor="language-select">Choose Chat Translation Language:</label>
          <select
            id="language-select"
            value={selectedLanguage}
            onChange={(e) => setSelectedLanguage(e.target.value)}
          >
            <option value="">-- Select Language --</option>
            {languages.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.name}
              </option>
            ))}
          </select>
        </section>

        <button className="btn-primary" onClick={handleSave}>
          Save Preferences
        </button>

        {message && <p className="message">{message}</p>}
      </div>
    </Layout>
  );
};

export default Languages;
