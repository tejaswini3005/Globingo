
import React, { useState } from "react";
import Sidebar from "../components/ChatSideBar";
import "../styles/layout.css";

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div className="dashboard">
      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />

      {/* Fixed toggle button always visible */}
      {/* <button className="fixed-toggle-button" onClick={toggleSidebar}>
        {sidebarOpen ? "✖" : "☰"}
      </button> */}

      <div className={`dashboard-content ${!sidebarOpen ? "full-width" : ""}`}>
        {children}
      </div>
    </div>
  );
};

export default Layout;
