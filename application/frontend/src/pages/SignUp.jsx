/**
 * Sign Up Page Component
 * 
 * Handles new user registration with the following features:
 * - Name and SFSU email validation
 * - Password creation with visibility toggle
 * - Privacy policy agreement checkbox
 * - Form validation using react-hook-form
 * - Error message display
 * - Navigation to dashboard upon successful signup
 * - Link to login page for existing users
 * 
 * The component uses the AuthContext for managing authentication state
 * and includes comprehensive client-side validation for all form fields.
 * 
 * @author Team 3
 * @version 1.0.0
 */

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import '../components/login.css';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import apiClient from '../utils/apiClient';

function SignUp() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch
  } = useForm({
    mode: 'onChange'
  });

  const onSubmit = async (data) => {
    try {
      setIsLoading(true);
      setError('');
      
      const response = await apiClient.post('/api/users/register', {
        name: data.name,
        email: data.email,
        password: data.password
      });

      login(response.data.user);
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
      setError(err.error || 'An error occurred during registration. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  const togglePassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit(onSubmit)}>
        <h1 className="login-title">GatorTrade Sign Up</h1>
        
        {error && <div className="error-message global-error">{error}</div>}
        
        <div className="login-field">
          <label htmlFor="name">Name<span className="required">*</span></label>
          <input
            type="text"
            id="name"
            placeholder="Enter your SFSU name"
            {...register("name", {
              required: "Name is required"
            })}
          />
          {errors.name && <div className="error-message">{errors.name.message}</div>}
        </div>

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
          <div className="password-input-container">
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              placeholder="Enter a password (8 or more characters)"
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

        <div className="login-field checkbox-field">
          <label className="checkbox-label">
            <input
              type="checkbox"
              {...register("privacyPolicy", {
                required: "You must agree to the Privacy Policy"
              })}
            />
            <span>I agree with GatorTrade's </span>
            <Link to="/privacy-policy">Privacy Policy</Link>
          </label>
          {errors.privacyPolicy && <div className="error-message">{errors.privacyPolicy.message}</div>}
        </div>

        <button 
          type="submit" 
          className="login-btn" 
          disabled={isLoading}
        >
          {isLoading ? 'Signing Up...' : 'Sign Up'}
        </button>
        
        <div className="signup-link">
          Already have an account? <Link to="/login">Log in here</Link>
        </div>
      </form>
    </div>
  );
}

export default SignUp; 