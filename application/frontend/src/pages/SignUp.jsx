import React, { useState } from 'react';
import '../components/login.css';
import { Link, useNavigate } from 'react-router-dom';

function SignUp() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Add signup logic here
    navigate('/dashboard'); // Redirect to dashboard after successful signup
  };

  const togglePassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h1 className="login-title">GatorTrade Sign Up</h1>
        
        <div className="login-field">
          <label htmlFor="name">Name<span className="required">*</span></label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Enter your SFSU name"
            required
          />
        </div>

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

        <div className="login-field">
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

        <div className="login-field checkbox-field">
          <label className="checkbox-label">
            <input
              type="checkbox"
              required
            />
            <span>I agree with GatorTrade's </span>
            <Link to="/privacy-policy">Privacy Policy</Link>
          </label>
        </div>

        <button type="submit" className="login-btn">Sign Up</button>
        
        <div className="signup-link">
          Already have an account? <Link to="/login">Log in here</Link>
        </div>
      </form>
    </div>
  );
}

export default SignUp; 