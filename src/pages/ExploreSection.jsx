import React, { useState } from "react";

function ExploreSection() {
  const [selectedTrend, setSelectedTrend] = useState(null);

  const trends = [
    { id: 1, title: "#ReactJS", type: "Topic", description: "Learn about React JavaScript library for building user interfaces.", posts: 1250 },
    { id: 2, title: "#WebDevelopment", type: "Topic", description: "Everything about web development technologies and best practices.", posts: 980 },
    { id: 3, title: "Charlie", type: "User", description: "Frontend developer passionate about UI/UX design.", followers: 542 },
    { id: 4, title: "Dana", type: "User", description: "Full-stack developer sharing coding tutorials.", followers: 1234 },
  ];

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
  };

  const subtitleStyle = {
    fontSize: "0.9rem",
    color: "#555",
    marginTop: "4px",
  };

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
    gap: "16px",
  };

  const cardStyle = {
    background: "#fff",
    padding: "16px 12px",
    borderRadius: "14px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    cursor: "pointer",
    transition: "transform 0.2s, box-shadow 0.2s",
  };

  const cardHoverStyle = {
    transform: "translateY(-2px)",
    boxShadow: "0 6px 16px rgba(0,0,0,0.08)",
  };

  const selectedCardStyle = {
    background: "#e3f2fd",
    border: "2px solid #007bff",
  };

  const typeStyle = {
    fontSize: "0.7rem",
    fontWeight: 600,
    color: "#007bff",
    textTransform: "uppercase",
  };

  const titleStyle = {
    fontSize: "1rem",
    fontWeight: "bold",
    marginTop: "4px",
    color: "#333",
  };

  const detailStyle = {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    border: "2px solid #007bff",
    marginTop: "10px",
  };

  const backButtonStyle = {
    background: "#007bff",
    color: "#fff",
    border: "none",
    padding: "8px 16px",
    borderRadius: "8px",
    cursor: "pointer",
    marginBottom: "10px",
  };

  return (
    <div style={sectionStyle}>
      <header style={headerStyle}>
        <h2 style={{ color: "#007bff" }}>🔍 Explore</h2>
        <p style={subtitleStyle}>
          Discover trending posts, topics, and new people!
        </p>
      </header>

      {selectedTrend ? (
        <div>
          <button style={backButtonStyle} onClick={() => setSelectedTrend(null)}>
            ← Back to Explore
          </button>
          <div style={detailStyle}>
            <span style={typeStyle}>{selectedTrend.type}</span>
            <h3 style={titleStyle}>{selectedTrend.title}</h3>
            <p style={{ marginTop: "10px", color: "#555" }}>{selectedTrend.description}</p>
            {selectedTrend.type === "Topic" ? (
              <p style={{ marginTop: "10px", fontWeight: "bold" }}>📊 {selectedTrend.posts} posts</p>
            ) : (
              <p style={{ marginTop: "10px", fontWeight: "bold" }}>👥 {selectedTrend.followers} followers</p>
            )}
            <button style={{ ...backButtonStyle, marginTop: "15px" }}>
              {selectedTrend.type === "Topic" ? "View Posts" : "Follow"}
            </button>
          </div>
        </div>
      ) : (
        <div style={gridStyle}>
          {trends.map((item) => (
            <div
              key={item.id}
              style={{
                ...cardStyle,
                ...(selectedTrend?.id === item.id ? selectedCardStyle : {}),
              }}
              onClick={() => setSelectedTrend(item)}
              onMouseEnter={(e) => {
                Object.assign(e.currentTarget.style, cardHoverStyle);
              }}
              onMouseLeave={(e) => {
                Object.assign(e.currentTarget.style, cardStyle);
              }}
            >
              <span style={typeStyle}>{item.type}</span>
              <h3 style={titleStyle}>{item.title}</h3>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ExploreSection;
