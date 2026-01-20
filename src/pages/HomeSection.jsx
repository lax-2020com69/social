import React from "react";
import Feed from "../components/Feed";

function HomeSection({ searchQuery }) {
  // Inline styles
  const sectionStyle = {
    background: "#fff",
    padding: "20px",
    borderRadius: "16px",
    boxShadow: "0 4px 14px rgba(0,0,0,0.06)",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  };

  const headerStyle = {
    color: "#007bff",
    marginBottom: "12px",
  };

  return (
    <div style={sectionStyle}>
      <h2 style={headerStyle}>🏠 Home</h2>
      <Feed searchQuery={searchQuery} />
    </div>
  );
}

export default HomeSection;
