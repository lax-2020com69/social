import React, { useState, useEffect } from "react";

function ProfileSection() {
  const [userData, setUserData] = useState({ name: "", email: "" });

  useEffect(() => {
    const storedData = localStorage.getItem("userData");
    if (storedData) {
      setUserData(JSON.parse(storedData));
    }
  }, []);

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

  const cardStyle = {
    background: "#f9f9f9",
    padding: "16px",
    borderRadius: "12px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.03)",
    transition: "transform 0.2s, box-shadow 0.2s",
  };

  const cardHoverStyle = {
    transform: "translateY(-2px)",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
  };

  const textStyle = {
    fontSize: "0.95rem",
    color: "#333",
    lineHeight: "1.4",
  };

  const infoItems = [
    { label: "Name", value: userData.name || "Not set" },
    { label: "Username", value: "@" + (userData.name ? userData.name.toLowerCase().replace(/\s+/g, '') : "user") },
    { label: "Email", value: userData.email || "Not set" },
    { label: "Location", value: "Not set" },
  ];

  return (
    <div style={sectionStyle}>
      <h2 style={headerStyle}>👤 Profile</h2>

      {infoItems.map((item, idx) => (
        <div
          key={idx}
          style={cardStyle}
          onMouseEnter={(e) => Object.assign(e.currentTarget.style, cardHoverStyle)}
          onMouseLeave={(e) => Object.assign(e.currentTarget.style, cardStyle)}
        >
          <strong>{item.label}:</strong> <span style={textStyle}>{item.value}</span>
        </div>
      ))}
    </div>
  );
}

export default ProfileSection;
