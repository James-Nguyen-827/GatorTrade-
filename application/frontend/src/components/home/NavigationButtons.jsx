/**
 * Navigation Buttons Component
 * 
 * A dynamic navigation component that provides user authentication controls and
 * navigation options. The component adapts its display based on the user's
 * authentication status and provides a dropdown menu for authenticated users.
 * 
 * Features:
 * - Dynamic rendering based on authentication status
 * - Dropdown menu for authenticated users
 * - Post button for creating new listings
 * - Login button for unauthenticated users
 * - About Us link for all users
 * - Click-outside handling for dropdown menu
 * 
 * State Management:
 * - Local state for dropdown visibility
 * - Uses refs for click-outside detection
 * - Integrates with authentication context
 * 
 * Navigation Options:
 * - Post: Navigates to post creation page
 * - Dashboard: Available for authenticated users
 * - Login: Available for unauthenticated users
 * - About Us: Available for all users
 * 
 * @component
 * @requires react
 * @requires react-router-dom
 * @requires prop-types
 * 
 * @param {Object} props
 * @param {boolean} props.isAuthenticated - User authentication status
 * @param {Function} props.onLogout - Callback function for logout action
 * 
 * @example
 * ```jsx
 * <NavigationButtons
 *   isAuthenticated={true}
 *   onLogout={handleLogout}
 * />
 * ```
 * 
 * @author Team 3
 * @version 1.0.0
 */

import React, { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';

const NavigationButtons = ({ isAuthenticated, onLogout }) => {
    const [showDropdown, setShowDropdown] = useState(false);
    const navigate = useNavigate();
    const dropdownRef = useRef(null);
    const accountBtnRef = useRef(null);

    useEffect(() => {
        if (!showDropdown) return;
        function handleClickOutside(event) {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target) &&
                accountBtnRef.current &&
                !accountBtnRef.current.contains(event.target)
            ) {
                setShowDropdown(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [showDropdown]);

    const handleLogout = () => {
        onLogout();
        navigate('/');
    };

    return (
        <div className="action-buttons">
            <button 
                className="btn btn-primary action-btn" 
                onClick={() => navigate('/dashboard/post')}
            >
                Post
            </button>
            {isAuthenticated ? (
                <div className="dropdown">
                    <button 
                        className="btn btn-outline-secondary action-btn"
                        onClick={() => setShowDropdown(!showDropdown)}
                        ref={accountBtnRef}
                    >
                        Account
                    </button>
                    {showDropdown && (
                        <div className="dropdown-menu show" ref={dropdownRef}>
                            <button 
                                className="dropdown-item" 
                                onClick={() => navigate('/dashboard')}
                            >
                                Dashboard
                            </button>
                            <button 
                                className="dropdown-item" 
                                onClick={handleLogout}
                            >
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            ) : (
                <button 
                    className="btn btn-outline-secondary action-btn" 
                    onClick={() => navigate('/login')}
                >
                    Login
                </button>
            )}
            <button 
                className="btn btn-outline-secondary action-btn" 
                onClick={() => navigate('/about')}
            >
                About Us
            </button>
        </div>
    );
};

NavigationButtons.propTypes = {
    isAuthenticated: PropTypes.bool.isRequired,
    onLogout: PropTypes.func.isRequired
};

export default NavigationButtons; 