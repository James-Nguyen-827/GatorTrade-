/**
 * Navigation Bar Component
 * 
 * Main navigation component with the following features:
 * - Responsive navigation menu
 * - User authentication status display
 * - Search functionality
 * - Category navigation
 * - Mobile-friendly hamburger menu
 * 
 * The component includes:
 * - Dynamic navigation links
 * - User profile dropdown
 * - Search bar integration
 * - Responsive design
 * - Authentication state integration
 * 
 * @author Team 3
 * @version 1.0.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useCategories } from '../../contexts/CategoriesContext';
import { useProducts } from '../../contexts/ProductsContext';
import { useAuth } from '../../contexts/AuthContext';
import './navbar.css';

const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { categories, selectedCategory, updateCategory, loading } = useCategories();
    const { searchQuery, setSearchQuery } = useProducts();
    const { isAuthenticated, logout } = useAuth();

    // Local input state for search bar (keeps typing reactive)
    const [localSearch, setLocalSearch] = useState('');
    const [isValid, setIsValid] = useState(true);
    const [showDropdown, setShowDropdown] = useState(false);

    // Check if we're on the login, signup, or any about page
    const isAuthPage = location.pathname === '/login' || location.pathname === '/signup';
    const isAboutPage = location.pathname.startsWith('/about');

    // Sync local search bar with global search state
    useEffect(() => {
        setLocalSearch(searchQuery);
    }, [searchQuery]);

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

    const validateSearch = (value) => {
        // Allow empty searches
        if (value.trim() === '') return true;
        
        // Check for leading whitespace
        if (value.startsWith(' ')) return false;
        
        // For non-empty searches, validate alphanumeric with max 40 chars
        const alphanumericRegex = /^[a-zA-Z0-9][a-zA-Z0-9\s]{0,39}$/;
        return alphanumericRegex.test(value);
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (!validateSearch(localSearch)) {
            return;
        }
        
        // If valid, proceed with search
        setSearchQuery(localSearch);
        const params = new URLSearchParams(window.location.search);
        params.set('search', localSearch);
        params.set('category', selectedCategory);
        navigate(`/?${params.toString()}`);
    };

    const handleSearchChange = (e) => {
        const value = e.target.value;
        setLocalSearch(value);
        setIsValid(validateSearch(value));
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    // Get display name of selected category
    const selectedCategoryName = 
        categories.find(cat => String(cat.id) === String(selectedCategory))?.name || 'All';

    return (
        <>
            <div className="navbar-banner">
                <div className="banner-text">
                    SFSU Software Engineering Project CSC 648-848, Spring 2025. For Demonstration Only
                </div>
                <div className="banner-text">
                    CSC 648/848 Spring 2025 Team 3
                </div>
            </div>
            <nav className="navbar navbar-expand-lg bg-white border-bottom py-3">
                <div className="container">
                    <a className="navbar-brand" href="/">GatorTrade</a>
                    {/* Only show search bar and buttons if not on About page */}
                    {!isAuthPage && !isAboutPage && (
                        <>
                            <div className="d-flex justify-content-center flex-grow-1 me-3">
                                <form className="search-form" onSubmit={handleSearch}>
                                    <div className="input-group">
                                        <button
                                            className="btn category-dropdown-btn"
                                            type="button"
                                            data-bs-toggle="dropdown"
                                            aria-expanded="false"
                                        >
                                            <span>{selectedCategoryName}</span>
                                            <i className="bi bi-chevron-down category-dropdown-icon"></i>
                                        </button>

                                        <ul className="dropdown-menu">
                                            <li>
                                                <button
                                                    className={`dropdown-item ${selectedCategory === 'all' ? 'active' : ''}`}
                                                    type="button"
                                                    onClick={() => updateCategory('all')}
                                                >
                                                    All
                                                </button>
                                            </li>
                                            {loading ? (
                                                <li><span className="dropdown-item">Loading...</span></li>
                                            ) : (
                                                categories.map(category => (
                                                    <li key={category.id}>
                                                        <button
                                                            className={`dropdown-item ${selectedCategory === category.id ? 'active' : ''}`}
                                                            type="button"
                                                            onClick={() => updateCategory(category.id)}
                                                        >
                                                            {category.name}
                                                        </button>
                                                    </li>
                                                ))
                                            )}
                                        </ul>

                                        <input
                                            type="search"
                                            className="form-control search-input"
                                            placeholder="Search (e.g. CSC 648 book)"
                                            aria-label="Search"
                                            value={localSearch}
                                            onChange={handleSearchChange}
                                        />

                                        <button
                                            className="btn search-submit-btn"
                                            type="submit"
                                        >
                                            <i className="bi bi-search"></i>
                                        </button>
                                    </div>
                                    
                                    {!isValid && localSearch && (
                                        <div 
                                            className="alert alert-danger py-2 w-100 validation-alert" 
                                            role="alert"
                                        >
                                            Please enter 1-40 alphanumeric characters only
                                        </div>
                                    )}
                                </form>
                            </div>
                            <div className="d-flex gap-2 ms-auto action-buttons">
                                <button className="btn btn-primary action-btn" onClick={() => navigate('/dashboard/post')}>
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
                                                <button className="dropdown-item" onClick={() => navigate('/dashboard')}>
                                                    Dashboard
                                                </button>
                                                <button className="dropdown-item" onClick={handleLogout}>
                                                    Logout
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                ) : (
                                    <button className="btn btn-outline-secondary action-btn" onClick={() => navigate('/login')}>
                                        Login
                                    </button>
                                )}
                                <button className="btn btn-outline-secondary action-btn" onClick={() => navigate('/about')}>
                                    About Us
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </nav>
        </>
    );
};

export default Navbar;