/**
 * App Component
 * 
 * Root component that provides the core application structure:
 * - Router setup for navigation
 * - Authentication context provider
 * - Main application routes
 * 
 * This component serves as a wrapper for the entire application,
 * ensuring that routing and authentication are available throughout
 * the component tree.
 * 
 * @author Team 3
 * @version 1.0.0
 */

import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import AppRoutes from './routes';

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
}

export default App; 