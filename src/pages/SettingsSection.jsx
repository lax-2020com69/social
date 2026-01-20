import React, { useState } from "react";

function SettingsSection() {
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const validatePassword = (password) => {
    const errors = [];
    
    if (password.length < 8) {
      errors.push("At least 8 characters");
    }
    if (!/[A-Z]/.test(password)) {
      errors.push("One uppercase letter");
    }
    if (!/[a-z]/.test(password)) {
      errors.push("One lowercase letter");
    }
    if (!/\d/.test(password)) {
      errors.push("One number");
    }
    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
      errors.push("One special character");
    }
    
    return errors;
  };

  const handleChangePassword = () => {
    if (!currentPassword) {
      setMessage("Current password is required.");
      return;
    }
    if (!newPassword) {
      setMessage("New password is required.");
      return;
    }
    if (!confirmPassword) {
      setMessage("Please confirm your new password.");
      return;
    }
    
    const passwordErrors = validatePassword(newPassword);
    if (passwordErrors.length > 0) {
      setMessage(`New password must contain: ${passwordErrors.join(", ")}`);
      return;
    }
    
    if (newPassword !== confirmPassword) {
      setMessage("New passwords do not match.");
      return;
    }
    
    if (currentPassword === newPassword) {
      setMessage("New password must be different from current password.");
      return;
    }
    
    // Mock password change
    setMessage("Password changed successfully!");
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setTimeout(() => {
      setShowChangePassword(false);
      setMessage("");
    }, 2000);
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

  const cardStyle = {
    background: "#f9f9f9",
    padding: "16px",
    borderRadius: "12px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.03)",
    transition: "transform 0.2s, box-shadow 0.2s",
    cursor: "pointer",
  };

  const cardHoverStyle = {
    transform: "translateY(-2px)",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
  };

  const settingItems = [
    { label: "Change Password", description: "Update your account password.", action: () => setShowChangePassword(true) },
    { label: "Privacy Settings", description: "Control who sees your activity.", action: () => alert("Privacy settings coming soon!") },
    { label: "Notification Preferences", description: "Manage alerts and notifications.", action: () => alert("Notification preferences coming soon!") },
    { label: "Language", description: "Select your preferred language.", action: () => alert("Language settings coming soon!") },
  ];

  const descriptionStyle = {
    fontSize: "0.95rem",
    color: "#333",
    lineHeight: "1.4",
  };

  const modalStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  };

  const modalContentStyle = {
    background: "#fff",
    padding: "30px",
    borderRadius: "16px",
    width: "400px",
    maxWidth: "90%",
  };

  const formStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  };

  const inputStyle = {
    padding: "10px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    fontSize: "16px",
  };

  const buttonStyle = {
    padding: "10px",
    background: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
  };

  const cancelButtonStyle = {
    ...buttonStyle,
    background: "#6c757d",
  };

  const messageStyle = {
    color: message.includes("successfully") ? "green" : "red",
    fontSize: "14px",
    textAlign: "center",
  };

  return (
    <div style={sectionStyle}>
      <h2 style={headerStyle}>⚙️ Settings</h2>

      {settingItems.map((item, idx) => (
        <div
          key={idx}
          style={cardStyle}
          onClick={item.action}
          onMouseEnter={(e) => Object.assign(e.currentTarget.style, cardHoverStyle)}
          onMouseLeave={(e) => Object.assign(e.currentTarget.style, cardStyle)}
        >
          <strong>{item.label}</strong>
          <p style={descriptionStyle}>{item.description}</p>
        </div>
      ))}

      {showChangePassword && (
        <div style={modalStyle} onClick={() => setShowChangePassword(false)}>
          <div style={modalContentStyle} onClick={(e) => e.stopPropagation()}>
            <h3 style={{ marginBottom: "20px", color: "#007bff" }}>Change Password</h3>
            <form style={formStyle} onSubmit={(e) => { e.preventDefault(); handleChangePassword(); }}>
              <input
                type="password"
                placeholder="Current Password"
                style={inputStyle}
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
              />
              <input
                type="password"
                placeholder="New Password (8+ chars, uppercase, lowercase, number, special)"
                style={inputStyle}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
              <input
                type="password"
                placeholder="Confirm New Password"
                style={inputStyle}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              {message && <div style={messageStyle}>{message}</div>}
              <div style={{ display: "flex", gap: "10px" }}>
                <button type="submit" style={buttonStyle}>Change Password</button>
                <button type="button" style={cancelButtonStyle} onClick={() => setShowChangePassword(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default SettingsSection;
