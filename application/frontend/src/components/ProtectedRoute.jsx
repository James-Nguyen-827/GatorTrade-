/**
 * Protected Route Component
 * 
 * Higher-order component that protects routes requiring authentication:
 * - Checks authentication status using AuthContext
 * - Redirects unauthenticated users to login
 * - Preserves attempted route for post-login redirect
 * 
 * @author Team 3
 * @version 1.0.0
 */

import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    // Redirect to login while saving the attempted route location
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default ProtectedRoute; 