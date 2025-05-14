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
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import apiClient from '../utils/apiClient';
import '../components/login.css';

function Login() {
  // Navigation and state management hooks
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  
  // Form handling with react-hook-form
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    mode: 'onChange'
  });

  // Handle form submission and user authentication
  const onSubmit = async (data) => {
    try {
      setIsLoading(true);
      setError('');
      
      const response = await apiClient.post('/api/users/login', {
        email: data.email,
        password: data.password
      });

      login(response.data.user);
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
      setError(err.error || 'Invalid email or password');
    } finally {
      setIsLoading(false);
    }
  };

  // Toggle password visibility
  const togglePassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit(onSubmit)}>
        <h1 className="login-title">GatorTrade Login</h1>
        
        {error && <div className="error-message global-error">{error}</div>}
        
        {/* SFSU email input with domain validation */}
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

        {/* Password input with visibility toggle */}
        <div className="login-field">
          <label htmlFor="password">Password<span className="required">*</span></label>
          <Link to="/forgot-password" className="forgot-link">Forgot your password?</Link>
          <div className="password-input-container">
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              placeholder="Enter your password (8 or more characters)"
              {...register("password", {
                required: "Password is required"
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

        {/* Submit button with loading state */}
        <button 
          type="submit" 
          className="login-btn"
          disabled={isLoading}
        >
          {isLoading ? 'Logging in...' : 'Log In'}
        </button>
        
        {/* Signup link for new users */}
        <div className="signup-link">
          Don't have an account? <Link to="/signup">Sign up here</Link>
        </div>
      </form>
    </div>
  );
}

export default Login; 