import React, { useState } from "react";
import "../styles/Login.css";
import { Link } from "react-router-dom";

function Login() {

  const [formData, setFormData] = useState({
    username: "",
    password: ""
  });

  const [errors, setErrors] = useState({});

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Password validation function
  const validatePassword = (password) => {
    const regex =
      /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;
    return regex.test(password);
  };

  

  // Form validation
  const validate = () => {
    let newErrors = {};

    if (!formData.username.trim()) {
      newErrors.username = "Username is required";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } 
    else if (!validatePassword(formData.password)) {
      newErrors.password =
        "Password must be 8+ characters with letters, numbers & special character";
    }

    return newErrors;
  };

  // Submit handler
  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {

      // Store in localStorage
      localStorage.setItem("user", JSON.stringify(formData));

      alert("Login Successful 🤎");

      // Clear form
      setFormData({
        username: "",
        password: ""
      });

      setErrors({});
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">

        <h2 className="login-title">Welcome Back 🤎</h2>
        <p className="login-subtitle">
          Login to your StyleVault
        </p>

        <form onSubmit={handleSubmit}>

          {/* Username */}
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              name="username"
              placeholder="Enter your username"
              value={formData.username}
              onChange={handleChange}
            />
            {errors.username && (
              <p className="error-text">{errors.username}</p>
            )}
          </div>

          {/* Password */}
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
            />

            {/* Forgot Password */}
              <div className="forgot-password">
                <Link to="/forgot-password">Forgot Password?</Link>
              </div>

              <button type="submit" className="login-btn-main">
                Login
              </button>

              {/* Sign Up */}
              <div className="signup-link">
                Don’t have an account?{" "}
                <Link to="/signup" className="signup-text">
                  Sign Up
                </Link>
              </div>


            {errors.password && (
              <p className="error-text">{errors.password}</p>
            )}
          </div>



        </form>

      </div>
    </div>
  );
}

export default Login;