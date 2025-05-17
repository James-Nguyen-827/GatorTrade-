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
 * 
 * // Consider breaking this component into smaller sub-components for better maintainability
 * // Add prop-types for better type checking and documentation
 * // Consider using TypeScript for better type safety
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

    // Consider extracting this click outside handler to a custom hook for reusability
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

    // Consider moving validation logic to a separate utility file
    const validateSearch = (value) => {
        // Allow empty searches
        if (value.trim() === '') return true;
        
        // Check for leading whitespace
        if (value.startsWith(' ')) return false;
        
        // For non-empty searches, validate alphanumeric with max 40 chars
        const alphanumericRegex = /^[a-zA-Z0-9][a-zA-Z0-9\s]{0,39}$/;
        return alphanumericRegex.test(value);
    };

    // Consider using a debounce function for search to improve performance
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
            {/* Consider extracting this banner to a separate component */}
            <div style={{ width: '100%', background: '#f8f9fa', padding: '2px 0', textAlign: 'center' }}>
                <div style={{ fontSize: '0.85rem', color: '#888' }}>
                    SFSU Software Engineering Project CSC 648-848, Spring 2025. For Demonstration Only
                </div>
                <div style={{ fontSize: '0.85rem', color: '#888' }}>
                    CSC 648/848 Spring 2025 Team 3
                </div>
            </div>
            {/* Consider moving inline styles to CSS classes for better maintainability */}
            <nav className="navbar navbar-expand-lg bg-white border-bottom py-3">
                <div className="container">
                    <a className="navbar-brand fw-semibold" href="/" style={{ 
                        fontSize: '2.2rem',
                        fontWeight: '700',
                        marginRight: '2rem',
                        marginLeft: '-4rem',
                        paddingTop: '0',
                        paddingBottom: '0',
                        padding: '0',
                        lineHeight: '1.2'
                    }}>GatorTrade</a>
                    {/* Consider extracting search form to a separate component */}
                    {!isAuthPage && !isAboutPage && (
                        <>
                            <div className="d-flex justify-content-center flex-grow-1 me-3">
                                <form className="input-group position-relative" style={{ maxWidth: '500px', width: '100%' }} onSubmit={handleSearch}>
                                    <div className="input-group">

                                        {/* Consider moving inline styles to CSS classes for better maintainability */}
                                        <button
                                            className="btn border"
                                            type="button"
                                            data-bs-toggle="dropdown"
                                            aria-expanded="false"
                                            style={{
                                                borderRadius: '50px 0 0 50px',
                                                borderColor: '#dee2e6',
                                                backgroundColor: 'white',
                                                color: '#6c757d',
                                                width: '120px',
                                                whiteSpace: 'nowrap',
                                                overflow: 'hidden',
                                                textOverflow: 'ellipsis',
                                                borderRight: 'none',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'space-between',
                                                padding: '0.375rem 0.75rem'
                                            }}
                                        >
                                            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{selectedCategoryName}</span>
                                            <i className="bi bi-chevron-down ms-1" style={{ fontSize: '0.8rem' }}></i>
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

                                        {/* Consider moving inline styles to CSS classes for better maintainability */}
                                        <input
                                            type="search"
                                            className="form-control border"
                                            placeholder="Search (e.g. CSC 648 book)"
                                            aria-label="Search"
                                            value={localSearch}
                                            onChange={handleSearchChange}
                                            style={{
                                                boxShadow: 'none',
                                                borderColor: '#dee2e6',
                                                borderRight: 'none',
                                                borderLeft: '2px solid #dee2e6',
                                                borderRadius: '0'
                                            }}
                                        />

                                        {/* Consider moving inline styles to CSS classes for better maintainability */}
                                        <button
                                            className="btn border"
                                            type="submit"
                                            style={{
                                                borderRadius: '0 50px 50px 0',
                                                borderColor: '#dee2e6',
                                                backgroundColor: 'white',
                                                color: '#6c757d',
                                                borderLeft: '2px solid #dee2e6'
                                            }}
                                        >
                                            <i className="bi bi-search"></i>
                                        </button>
                                    </div>
                                    
                                    {!isValid && localSearch && (
                                        <div 
                                            className="alert alert-danger py-2 w-100" 
                                            role="alert" 
                                            style={{ 
                                                fontSize: '0.875rem',
                                                position: 'absolute',
                                                top: '100%',
                                                zIndex: 1000
                                            }}
                                        >
                                            Please enter 1-40 alphanumeric characters only
                                        </div>
                                    )}
                                </form>
                            </div>
                            {/* Consider extracting navigation buttons to a separate component */}
                            <div className="d-flex gap-2 ms-auto" style={{ marginRight: '-4rem' }}>
                                <button className="btn btn-primary px-4" style={{ borderRadius: '50px' }} onClick={() => navigate('/dashboard/post')}>
                                    Post
                                </button>
                                {isAuthenticated ? (
                                    <div className="dropdown">
                                        <button 
                                            className="btn btn-outline-secondary px-4" 
                                            style={{ borderRadius: '50px' }}
                                            onClick={() => setShowDropdown(!showDropdown)}
                                            ref={accountBtnRef}
                                        >
                                            Account
                                        </button>
                                        {showDropdown && (
                                            <div className="dropdown-menu show" style={{ right: '0', left: 'auto' }} ref={dropdownRef}>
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
                                    <button className="btn btn-outline-secondary px-4" style={{ borderRadius: '50px' }} onClick={() => navigate('/login')}>
                                        Login
                                    </button>
                                )}
                                <button className="btn btn-outline-secondary px-4" style={{ borderRadius: '50px' }} onClick={() => navigate('/about')}>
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

// Consider adding component documentation using JSDoc
export default Navbar;