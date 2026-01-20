import React from "react";

function Sidebar({ activePage, setActivePage }) {
  // Mock data for badges - in a real app, this would come from props or context
  const unreadMessages = 2;
  const unreadNotifications = 3;

  const menuItems = [
    { icon: "🏠", label: "Home" },
    { icon: "🔍", label: "Explore" },
    { icon: "💬", label: "Messages", badge: unreadMessages },
    { icon: "🔔", label: "Notifications", badge: unreadNotifications },
    { icon: "👤", label: "Profile" },
    { icon: "⚙️", label: "Settings" },
  ];

  return (
    <aside className="sidebar upgraded">
      <ul>
        {menuItems.map((item) => (
          <li
            key={item.label}
            className={activePage === item.label ? "active" : ""}
            onClick={() => setActivePage(item.label)}
          >
            <div className="icon">{item.icon}</div>
            <div className="label">{item.label}</div>
            {item.badge && item.badge > 0 && <span className="badge">{item.badge}</span>}
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default Sidebar;
