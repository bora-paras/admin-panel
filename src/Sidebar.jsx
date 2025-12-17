import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Dashboard.css";
import { ChevronDown, ChevronRight } from "lucide-react";

const SidebarItem = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <li className="sidebar-item-container">
      <div className="sidebar-item" onClick={() => setIsOpen(!isOpen)}>
        <span>{title}</span>
        <span className="toggle-icon">
          {isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
        </span>
      </div>
      {isOpen && <ul className="nested-list">{children}</ul>}
    </li>
  );
};

const Sidebar = ({ isDarkMode }) => {
  return (
    <aside className={`sidebar ${isDarkMode ? "dark" : ""}`}>
      <ul>
        <SidebarItem title="Dashboard">
          <li>
            <NavLink
              to="/admindashboard"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Admin Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/leads"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Leads
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/deals"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Deals
            </NavLink>
          </li>
        </SidebarItem>

        <SidebarItem title="Social Media">
          <SidebarItem title="Facebook">
            <li>
              <NavLink
                to="/facebook/messages"
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                Messages
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/facebook/campaigns"
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                Campaigns
              </NavLink>
            </li>
          </SidebarItem>

          <SidebarItem title="Instagram">
            <li>
              <NavLink
                to="/instagram/messages"
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                Messages
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/instagram/stories"
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                Stories
              </NavLink>
            </li>
          </SidebarItem>

          <SidebarItem title="Twitter">
            <li>
              <NavLink
                to="/twitter/messages"
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                Messages
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/twitter/analytics"
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                Analytics
              </NavLink>
            </li>
          </SidebarItem>
        </SidebarItem>

        <SidebarItem title="Invoices">
          <li>
            <NavLink
              to="/invoices"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Invoices
            </NavLink>
          </li>
        </SidebarItem>

        <SidebarItem title="Setting">
          <li>
            <NavLink
              to="/profile"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Profile
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/account"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Account Settings
            </NavLink>
          </li>
        </SidebarItem>
      </ul>
    </aside>
  );
};

export default Sidebar;
