import React, { useState } from "react";

function Login({ onLogin }) {
  const [formData, setFormData] = useState({
    email: localStorage.getItem("rememberedEmail") || "",
    password: ""
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loginAttempts, setLoginAttempts] = useState(0);
  const [successMessage, setSuccessMessage] = useState("");
  const [rememberMe, setRememberMe] = useState(!!localStorage.getItem("rememberedEmail"));

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear errors and success messages when user starts typing
    if (errors[name] || errors.general) {
      setErrors(prev => ({
        ...prev,
        [name]: "",
        general: ""
      }));
    }
    if (successMessage) {
      setSuccessMessage("");
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    // Email validation
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    
    // Password validation
    if (!formData.password) {
      newErrors.password = "Password is required";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate API call delay
    setTimeout(() => {
      // Check if user exists and credentials are valid (in real app, this would be server validation)
      const storedUserData = localStorage.getItem("userData");
      if (storedUserData) {
        const userData = JSON.parse(storedUserData);
        if (userData.email === formData.email.toLowerCase() && userData.password === formData.password) {
          // Successful login
          setLoginAttempts(0); // Reset attempts on success
          
          // Handle remember me
          if (rememberMe) {
            localStorage.setItem("rememberedEmail", formData.email.toLowerCase());
          } else {
            localStorage.removeItem("rememberedEmail");
          }
          
          setSuccessMessage("Login successful! Welcome back!");
          setTimeout(() => {
            onLogin();
          }, 1500); // Slightly longer delay for success message
        } else if (userData.email === formData.email.toLowerCase()) {
          // Email correct, password wrong
          const newAttempts = loginAttempts + 1;
          setLoginAttempts(newAttempts);
          
          if (newAttempts >= 3) {
            setErrors({ general: "Too many failed attempts. Please try again later or reset your password." });
          } else {
            setErrors({ general: `Incorrect password. ${3 - newAttempts} attempts remaining.` });
          }
        } else {
          // Email not found
          setErrors({ general: "No account found with this email address. Please check your email or sign up." });
        }
      } else {
        setErrors({ general: "No account found. Please sign up to create an account." });
      }
      setIsSubmitting(false);
    }, 1000);
  };

  const switchToSignup = () => {
    window.location.hash = '#signup';
    window.location.reload(); // Simple way to switch
  };

  return (
    <div className="auth-container">
      <div className="auth-form">
        <h2>Login to MySocial</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleInputChange}
              className={errors.email ? "error" : ""}
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>
          
          <div className="form-group">
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleInputChange}
              className={errors.password ? "error" : ""}
            />
            {errors.password && <span className="error-message">{errors.password}</span>}
          </div>
          
          {errors.general && <div className="error-message general">{errors.general}</div>}
          {successMessage && <div className="success-message">{successMessage}</div>}
          
          <div className="form-group checkbox-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <span className="checkmark"></span>
              Remember me
            </label>
          </div>
          
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Logging in..." : "Login"}
          </button>
        </form>
        <div className="auth-links">
          <a href="#" onClick={(e) => { e.preventDefault(); alert("Password reset functionality would be implemented here."); }}>
            Forgot Password?
          </a>
        </div>
        <p>Don't have an account? <a href="#" onClick={switchToSignup}>Sign up</a></p>
      </div>
    </div>
  );
}

export default Login;