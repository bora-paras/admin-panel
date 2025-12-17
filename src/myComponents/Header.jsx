import React, { useState, useEffect } from "react";
import "./Header.css";
import Logo from "./images/logo-removebg-preview.png";
import { Search, Bell, User, Sun, Moon, MailWarning, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

const Header = ({ isDarkMode, setIsDarkMode }) => {
   const [notifications, setNotifications] = useState([
      {
        id: 1,
        name: "John Doe",
        action: "mentioned you in a project",
        project: "Client onboarding process",
        message: "@Jane Smith can we get an update about this? We need to complete this before June 29th",
        time: "2 mins ago",
        avatar: "https://i.pravatar.cc/30?img",
      },
      {
        id: 2,
        name: "Emily Clark",
        action: "assigned you in a project",
        project: "Create a marketing plan for project alpha",
        time: "1 day ago",
        avatar: "https://i.pravatar.cc/30?img=2",
      },
      {
        id: 3,
        name: "Michael Roberts",
        action: "assigned you in a project",
        project: "Product launch coordination",
        time: "Last week",
        avatar: "https://i.pravatar.cc/30?img=1",
      },
    ]);
  const toggleDarkMode = () => {
    setIsDarkMode((prevMode) => !prevMode);
  };

  const [isOpen, setIsOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false); 
  const [activeTab, setActiveTab] = useState("inbox");

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const handleProfileToggle = (e) => {
    e.stopPropagation();
    setIsOpen((prev) => !prev);
    setIsNotifOpen(false);
  };

  const handleNotificationToggle = (e) => {
    e.stopPropagation();
    setIsNotifOpen((prev) => !prev);
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest(".profile-menu")) {
        setIsOpen(false);
      }
      if (!e.target.closest(".notification-menu")) {
        setIsNotifOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);


  return (
    <header className={`header1 ${isDarkMode ? "dark" : ""}`}>
      <div className="head-img">
        <img src={Logo} alt="Logo" />
      </div>
      <button className="menu-button" onClick={toggleMenu}>
        {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
      </button>
      <div className={`header-right ${isMenuOpen ? "open" : ""}`}>
        <div className="search-bar">
          <Search className="search-icon" size={24} />
          <input type="text" placeholder="Search..." />
        </div>
        <button className="icon-button" onClick={toggleDarkMode}>
          {isDarkMode ? <Moon className="icons" size={24} /> : <Sun className="icons" size={24} />}
        </button>
        <Link to="/mail" className="icon-button">
          <MailWarning className="icons" size={24} />
        </Link>

        {/* 🔔 Notification Dropdown */}
        <div className="notification-menu">
  <button className="icon-button" onClick={handleNotificationToggle}>
    <Bell className="icons" size={24} />
  </button>

  {isNotifOpen && (
    <div className="notification-dropdown open">
      <div className="notification-header">
        <h3>Notifications</h3>
        <a href="#">Mark all as read</a>
      </div>

      <div className="notification-tabs">
        <button
          className={activeTab === "inbox" ? "active" : ""}
          onClick={() => setActiveTab("inbox")}
        >
          Inbox
        </button>
        <button
          className={activeTab === "unread" ? "active" : ""}
          onClick={() => setActiveTab("unread")}
        >
          Unread
        </button>
      </div>

      <div className="notifications-lists">
        {notifications.map((notification) => (
          <div key={notification.id} className="notification-items">
            <img src={notification.avatar} alt="avatar" className="avatars" />
            <div className="notification-contents">
              <p>
                <strong>{notification.name}</strong> {notification.action} -
                <strong> {notification.project}</strong>
              </p>
              {notification.message && <p className="message">{notification.message}</p>}
              <span className="time">{notification.time}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="notification-footer">
        <a href="/notifications">View all notifications</a>
      </div>
    </div>
  )}
</div>

        {/*  Profile Menu */}
        <div className="profile-menu">
          <button className="icon-button" onClick={handleProfileToggle}>
            <User className="icons" size={24} />
          </button>
          <ul className={`profile-dropdown ${isOpen ? "open" : ""}`}>
            <li><Link to="/dashboard">Dashboard</Link></li>
            <li><Link to="/profile">My Profile</Link></li>
            <li><Link to="/logout">Logout</Link></li>
          </ul>
        </div>
      </div>
    </header>
  );
};

export default Header;