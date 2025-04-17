import React from 'react';
import '../components/login.css';
import { Link, useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Add authentication logic here
    navigate('/dashboard'); // Redirect to dashboard after login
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
          <input
            type="password"
            id="password"
            name="password"
            placeholder="Enter a secure password"
            required
          />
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