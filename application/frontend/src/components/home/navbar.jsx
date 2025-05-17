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

import React from 'react';
import { useLocation } from 'react-router-dom';
import { useCategories } from '../../contexts/CategoriesContext';
import { useProducts } from '../../contexts/ProductsContext';
import { useAuth } from '../../contexts/AuthContext';
import NavbarBanner from './NavbarBanner';
import SearchForm from './SearchForm';
import NavigationButtons from './NavigationButtons';
import './navbar.css';

const Navbar = () => {
    const location = useLocation();
    const { categories, selectedCategory, updateCategory, loading } = useCategories();
    const { searchQuery, setSearchQuery } = useProducts();
    const { isAuthenticated, logout } = useAuth();

    // Check if we're on the login, signup, or any about page
    const isAuthPage = location.pathname === '/login' || location.pathname === '/signup';
    const isAboutPage = location.pathname.startsWith('/about');

    return (
        <>
            <NavbarBanner />
            <nav className="navbar navbar-expand-lg bg-white border-bottom py-3">
                <div className="container">
                    <a className="navbar-brand" href="/">GatorTrade</a>
                    {!isAuthPage && !isAboutPage && (
                        <>
                            <div className="d-flex justify-content-center flex-grow-1 me-3">
                                <SearchForm
                                    categories={categories}
                                    selectedCategory={selectedCategory}
                                    updateCategory={updateCategory}
                                    loading={loading}
                                    searchQuery={searchQuery}
                                    setSearchQuery={setSearchQuery}
                                />
                            </div>
                            <NavigationButtons
                                isAuthenticated={isAuthenticated}
                                onLogout={logout}
                            />
                        </>
                    )}
                </div>
            </nav>
        </>
    );
};

export default Navbar;