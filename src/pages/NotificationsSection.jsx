import React, { useState } from "react";

function NotificationsSection() {
  const [notifications, setNotifications] = useState([
    { id: 1, text: "Alice liked your post.", time: "10:20 AM", read: false },
    { id: 2, text: "Bob commented: 'Great work!'", time: "9:45 AM", read: false },
    { id: 3, text: "Your post reached 50 likes!", time: "Yesterday", read: true },
  ]);

  const markAsRead = (id) => {
    setNotifications(notifications.map(note =>
      note.id === id ? { ...note, read: true } : note
    ));
  };

  const dismissNotification = (id) => {
    setNotifications(notifications.filter(note => note.id !== id));
  };

  // Inline styles
  const sectionStyle = {
    background: "#fff",
    padding: "20px",
    borderRadius: "16px",
    boxShadow: "0 4px 14px rgba(0,0,0,0.06)",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  };

  const headerStyle = {
    marginBottom: "12px",
    color: "#007bff",
  };

  const notificationCardStyle = {
    background: "#f9f9f9",
    padding: "12px 16px",
    borderRadius: "12px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.03)",
    transition: "transform 0.2s, box-shadow 0.2s",
    cursor: "pointer",
    position: "relative",
  };

  const notificationHoverStyle = {
    transform: "translateY(-2px)",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
  };

  const unreadStyle = {
    background: "#fff3cd",
    borderLeft: "4px solid #ffc107",
  };

  const textStyle = {
    fontSize: "0.95rem",
    color: "#333",
  };

  const timeStyle = {
    fontSize: "0.75rem",
    color: "#777",
    marginTop: "6px",
    textAlign: "right",
  };

  const actionsStyle = {
    position: "absolute",
    top: "8px",
    right: "8px",
    display: "flex",
    gap: "5px",
  };

  const actionButtonStyle = {
    background: "none",
    border: "none",
    cursor: "pointer",
    fontSize: "0.8rem",
    padding: "2px 6px",
    borderRadius: "4px",
  };

  const markReadStyle = {
    ...actionButtonStyle,
    color: "#007bff",
  };

  const dismissStyle = {
    ...actionButtonStyle,
    color: "#dc3545",
  };

  return (
    <div style={sectionStyle}>
      <h2 style={headerStyle}>🔔 Notifications</h2>

      {notifications.length === 0 ? (
        <p style={{ color: "#555" }}>You have no new notifications.</p>
      ) : (
        notifications.map((note) => (
          <div
            key={note.id}
            style={{
              ...notificationCardStyle,
              ...(!note.read ? unreadStyle : {}),
            }}
            onMouseEnter={(e) =>
              Object.assign(e.currentTarget.style, notificationHoverStyle)
            }
            onMouseLeave={(e) =>
              Object.assign(e.currentTarget.style, notificationCardStyle)
            }
          >
            <div style={textStyle}>{note.text}</div>
            <div style={timeStyle}>{note.time}</div>
            <div style={actionsStyle}>
              {!note.read && (
                <button
                  style={markReadStyle}
                  onClick={(e) => { e.stopPropagation(); markAsRead(note.id); }}
                  title="Mark as read"
                >
                  ✓
                </button>
              )}
              <button
                style={dismissStyle}
                onClick={(e) => { e.stopPropagation(); dismissNotification(note.id); }}
                title="Dismiss"
              >
                ✕
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default NotificationsSection;
