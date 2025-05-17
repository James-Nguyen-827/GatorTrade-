/**
 * Navigation Buttons Component
 * Handles navigation links and user authentication menu
 * 
 * @component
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