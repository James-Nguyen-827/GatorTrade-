import React, { useState } from 'react';
import '../components/login.css';
import { Link, useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Add authentication logic here
    navigate('/dashboard'); // Redirect to dashboard after login
  };

  const togglePassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h1 className="login-title">GatorTrade Login</h1>
        <div className="login-field">
          <label htmlFor="email">Email<span className="required">*</span></label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter your SFSU Email (e.g. 98310919@sfsu.edu)"
            required
          />
        </div>
        <div className="login-field password-row">
          <label htmlFor="password">Password<span className="required">*</span></label>
          <Link to="/forgot-password" className="forgot-link">Forgot your password?</Link>
          <div className="password-input-container">
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              name="password"
              placeholder="Enter a secure password"
              required
            />
            <button
              type="button"
              className="password-toggle"
              onClick={togglePassword}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
            </button>
          </div>
        </div>
        <button type="submit" className="login-btn">Login</button>
        <div className="signup-link">
          Don't have an account? <Link to="/signup">Sign up here</Link>
        </div>
      </form>
    </div>
  );
}

export default Login; 