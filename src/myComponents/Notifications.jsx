import React, { useState } from "react";
import "./Notifications.css";
import { FaArrowLeft } from "react-icons/fa";
const Notifications = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      name: "John Doe",
      action: "mentioned you in a project",
      project: "Client onboarding process",
      message:
        "@Jane Smith can we get an update about this? We need to complete this before June 29th",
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

  const [selectedNotification, setSelectedNotification] = useState(null);

  return (
    <div className="notifications-container">
      
      {!selectedNotification ? (
        <>
          <div className="viewall">
            <h2>View all notifications</h2>
          </div>
          <div className="notifications-header">
            <h2>Notifications</h2>
            <a href="#">Mark all as read</a>
          </div>
          <div className="notifications-tabs">
            <span className="active">Inbox</span>
            <span>Unread</span>
          </div>
          <div className="notifications-lists">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className="notification-item"
                onClick={() => setSelectedNotification(notification)}
                style={{ cursor: "pointer" }} 
              >
                <img
                  src={notification.avatar}
                  alt="avatar"
                  className="avatar1"
                />
                <div className="notification-content">
                  <p>
                    <strong>{notification.name}</strong> {notification.action} -{" "}
                    <strong>{notification.project}</strong>
                  </p>
                  {notification.message && (
                    <p className="message">{notification.message}</p>
                  )}
                  <span className="time">{notification.time}</span>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
    
        <div className="notification-detail">
          <button onClick={() => setSelectedNotification(null)}> <FaArrowLeft /></button>
          <h2>{selectedNotification.project}</h2>
          <p>
            <strong>{selectedNotification.name}</strong>{" "}
            {selectedNotification.action}
          </p>
          <p className="message">{selectedNotification.message}</p>
          <span className="time">{selectedNotification.time}</span>
        </div>
      )}
    </div>
  );
};

export default Notifications;
