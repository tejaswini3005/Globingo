import React from "react";
import { useNavigate } from "react-router-dom";
import ChatSidebar from "../components/ChatSideBar";
import "../styles/dashboard.css";
import { MessageCircleMore, BarChart4, Languages } from "lucide-react";
import { toast } from "react-toastify";

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="dashboard-container">
      <ChatSidebar />
      <div className="dashboard-layout">

        <div className="dashboard-hero">
          <div className="dashboard-overlay">
            <div className="dashboard-overlay-content">
              <h1 className="dashboard-title">
                <span className="typewriter">Welcome to Globingo</span>
              </h1>
              <p className="dashboard-subtitle">
                Break language barriers. Connect globally. Chat freely.
              </p>
            </div>
          </div>
        </div>

        {/* ✅ Wrap your dashboard cards inside one div */}
        <div className="dashboard-cards-section">
          <div
            className="dashboard-card"
            onClick={() => {
              const user = sessionStorage.getItem("user");
              if (user) navigate("/chatroom");
              else {
                toast.warning("Please login first.");
                navigate("/login");
              }
            }}
          >
            <MessageCircleMore size={40} className="dashboard-icon" />
            <h3>Join Chat</h3>
            <p>Start a multilingual conversation in real-time.</p>
          </div>

          <div className="dashboard-card" onClick={() => navigate("/userstats")}>
            <BarChart4 size={40} className="dashboard-icon" />
            <h3>User Stats</h3>
            <p>See your chats, languages used, and more.</p>
          </div>

          <div className="dashboard-card" onClick={() => navigate("/languages")}>
            <Languages size={40} className="dashboard-icon" />
            <h3>Languages</h3>
            <p>Manage your preferred chat translation language.</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
