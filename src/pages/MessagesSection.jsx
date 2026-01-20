import React, { useState } from "react";

function MessagesSection() {
  const [selectedMessage, setSelectedMessage] = useState(null);

  const messages = [
    { id: 1, sender: "Alice", content: "Hey! How are you?", time: "10:15 AM", fullContent: "Hey! How are you? I hope you're doing well. Let's catch up soon!" },
    { id: 2, sender: "Bob", content: "Check out my new post!", time: "9:50 AM", fullContent: "Check out my new post! I think you'll really like it. It's about the latest React features." },
    { id: 3, sender: "Charlie", content: "Thanks for the follow!", time: "Yesterday", fullContent: "Thanks for the follow! I'm excited to see your content and connect with you." },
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
    color: "#007bff",
  };

  const messageCardStyle = {
    background: "#f9f9f9",
    padding: "12px 16px",
    borderRadius: "12px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.03)",
    transition: "transform 0.2s, box-shadow 0.2s",
    cursor: "pointer",
  };

  const messageCardHoverStyle = {
    transform: "translateY(-2px)",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
  };

  const selectedMessageStyle = {
    background: "#e3f2fd",
    border: "2px solid #007bff",
  };

  const senderStyle = {
    fontWeight: "bold",
    color: "#007bff",
    marginBottom: "4px",
  };

  const contentStyle = {
    fontSize: "0.95rem",
    color: "#333",
  };

  const timeStyle = {
    fontSize: "0.75rem",
    color: "#777",
    marginTop: "6px",
    textAlign: "right",
  };

  const fullMessageStyle = {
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
      <h2 style={headerStyle}>💬 Messages</h2>

      {selectedMessage ? (
        <div>
          <button style={backButtonStyle} onClick={() => setSelectedMessage(null)}>
            ← Back to Messages
          </button>
          <div style={fullMessageStyle}>
            <div style={senderStyle}>{selectedMessage.sender}</div>
            <div style={contentStyle}>{selectedMessage.fullContent}</div>
            <div style={timeStyle}>{selectedMessage.time}</div>
          </div>
        </div>
      ) : (
        <>
          {messages.length === 0 ? (
            <p style={{ color: "#555" }}>You have no new messages.</p>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                style={{
                  ...messageCardStyle,
                  ...(selectedMessage?.id === msg.id ? selectedMessageStyle : {}),
                }}
                onClick={() => setSelectedMessage(msg)}
                onMouseEnter={(e) =>
                  Object.assign(e.currentTarget.style, messageCardHoverStyle)
                }
                onMouseLeave={(e) =>
                  Object.assign(e.currentTarget.style, messageCardStyle)
                }
              >
                <div style={senderStyle}>{msg.sender}</div>
                <div style={contentStyle}>{msg.content}</div>
                <div style={timeStyle}>{msg.time}</div>
              </div>
            ))
          )}
        </>
      )}
    </div>
  );
}

export default MessagesSection;
