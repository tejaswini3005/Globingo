import React from 'react';
import { UserCircle, Settings, Languages, LogOut, LayoutDashboard } from 'lucide-react';
import { Link } from "react-router-dom";
import '../styles/chatSiderbar.css';

const ChatSidebar = ({ onLogout }) => {
  return (
    <div className="chat-app-sidebar">
      <div className="sidebar-top-icons">

        <Link to="/dashboard" className="sidebar-icon-item" title="Dashboard">
          <LayoutDashboard size={28} />
        </Link>

        <Link to="/profile" className="sidebar-icon-item" title="Profile">
          <UserCircle size={28} />
        </Link>

        <Link to="/settings" className="sidebar-icon-item" title="Settings">
          <Settings size={28} />
        </Link>

        <Link to="/languages" className="sidebar-icon-item" title="Languages">
          <Languages size={28} />
        </Link>

        {/* 
        <Link to="/notifications" className="sidebar-icon-item" title="Notifications">
          <Bell size={28} />
        </Link> 
        */}

        <Link to="/logout" className="sidebar-icon-item logout" title="Logout">
          <LogOut size={28} />
        </Link>
        
      </div>
    </div>
  );
};

export default ChatSidebar;
