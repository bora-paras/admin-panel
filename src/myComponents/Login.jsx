import React, { useState, useEffect } from "react";
import "./Login.css";
import { Link } from "react-router-dom";
import Logo from "./images/logo-removebg-preview.png";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const navigate = useNavigate();

  const handleSignIn = () => {
    // Bina validation ke seedha redirect
    navigate("/admindashboard");
  };
  // Hook to detect window width
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    console.log("Email:", email);
    console.log("Password:", password);
  };

  // Dynamic font size based on window width
  const headingStyle = {
    fontSize: windowWidth < 480 ? "18px" : windowWidth < 768 ? "22px" : "26px",
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-box">
          <div className="login-logo">
            <img src={Logo} alt="Company Logo" />
          </div>
          <h2 style={headingStyle}>Login to Your Account</h2>

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label>Email:</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="form-input"
              />
            </div>
            <div className="form-group">
              <label>Password:</label>
              <div className="password-container">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="form-input"
                />

                <span
                  className="toggle-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "🙈" : "👁️"}
                </span>
              </div>
            </div>
            <button
              type="button"
              className="login-button"
              onClick={handleSignIn}
            >
              Sign In
            </button>
          </form>
        </div>
        <div className="signup-section">
          <h2>New Here?</h2>
          <Link to="/signup" className="signup-button">
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
