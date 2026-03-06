import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/ForgotPassword.css";

function ForgotPassword() {

  const [username, setUsername] = useState("");

  const handleReset = () => {
    if (!username.trim()) {
      alert("Enter username");
      return;
    }

    alert("Reset link sent");

    // Clear form
    setUsername("");
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <h2>Reset Password 🤎</h2>

        <input
          type="text"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <button onClick={handleReset}>Send Reset Link</button>

        <div className="bottom-text">
          <Link to="/login">Back to Login</Link>
        </div>

      </div>
    </div>
  );
}

export default ForgotPassword;