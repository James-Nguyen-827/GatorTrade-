/**
 * Login Page Component
 * 
 * Handles user authentication through a login form with the following features:
 * - SFSU email validation
 * - Password visibility toggle
 * - Form validation using react-hook-form
 * - Error message display
 * - Navigation to dashboard upon successful login
 * - Link to signup page for new users
 * 
 * The component uses the AuthContext for managing authentication state
 * and includes client-side validation for email format and password length.
 * 
 * @author Team 3
 * @version 1.0.0
 */

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import '../components/login.css';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    mode: 'onChange'
  });

  const onSubmit = (data) => {
    // TODO: Add actual login logic here
    console.log(data);
    login(data); // Set the user as authenticated
    navigate('/dashboard');
  };

  const togglePassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit(onSubmit)}>
        <h1 className="login-title">GatorTrade Login</h1>
        
        <div className="login-field">
          <label htmlFor="email">Email<span className="required">*</span></label>
          <input
            type="email"
            id="email"
            placeholder="Enter your SFSU Email (e.g. 98310919@sfsu.edu)"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[a-zA-Z0-9._%+-]+@sfsu\.edu$/,
                message: "Must be a valid SFSU email (e.g. 98310919@sfsu.edu)"
              }
            })}
          />
          {errors.email && <div className="error-message">{errors.email.message}</div>}
        </div>

        <div className="login-field">
          <label htmlFor="password">Password<span className="required">*</span></label>
          <Link to="/forgot-password" className="forgot-link">Forgot your password?</Link>
          <div className="password-input-container">
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              placeholder="Enter your password (8 or more characters)"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 8,
                  message: "Password must be at least 8 characters"
                }
              })}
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
          {errors.password && (
            <div className="error-message">
              {errors.password.message}
            </div>
          )}
        </div>

        <button type="submit" className="login-btn">Log In</button>
        
        <div className="signup-link">
          Don't have an account? <Link to="/signup">Sign up here</Link>
        </div>
      </form>
    </div>
  );
}

export default Login; 