import React, { useState } from "react";
import "../styles/Login.css";
import { Link, useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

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

  // Form validation
  const validate = () => {
    let newErrors = {};

    if (!formData.username.trim()) {
      newErrors.username = "Username is required";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    }

    return newErrors;
  };

  // Submit handler
  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {

      const storedUser = JSON.parse(localStorage.getItem("signupUser"));

      // If user never signed up
      if (!storedUser) {
        alert("Please sign up first");
        return;
      }

      // Check username & password
      if (
        storedUser.username === formData.username &&
        storedUser.password === formData.password
      ) {

        localStorage.setItem("user", "loggedin");

        alert("Login Successful 🤎");

        navigate("/"); // redirect to home

      } else {
        alert("Username or password incorrect");
      }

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

            <div className="forgot-password">
              <Link to="/forgot-password">Forgot Password?</Link>
            </div>

            {errors.password && (
              <p className="error-text">{errors.password}</p>
            )}
          </div>

          <button type="submit" className="login-btn-main">
            Login
          </button>

          <div className="signup-link">
            Don’t have an account?{" "}
            <Link to="/signup" className="signup-text">
              Sign Up
            </Link>
          </div>

        </form>

      </div>
    </div>
  );
}

export default Login;