/**
 * Categories Context
 * 
 * Global state management for product categories with the following features:
 * - Category list management
 * - Selected category state
 * - URL synchronization with category selection
 * - Loading and error states
 * - API integration for category data
 * 
 * @author Team 3
 * @version 1.0.0
 */

import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import apiClient from '../utils/apiClient';

const CategoriesContext = createContext();


export const CategoriesProvider = ({ children }) => {
    // Core state management
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchParams, setSearchParams] = useSearchParams();

    // Initialize selected category from URL parameters
    useEffect(() => {
        const categoryFromUrl = searchParams.get('category') || 'all';
        setSelectedCategory(categoryFromUrl);
    }, []);

    // Fetch available categories from API
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                setLoading(true);
                const { data } = await apiClient.get('/api/categories');
                setCategories(data);
            } catch (err) {
                console.error('Error fetching categories:', err);
                setError('Failed to load categories');
            } finally {
                setLoading(false);
            }
        };

        fetchCategories();
    }, []);

    /**
     * Updates the selected category and synchronizes URL parameters
     * Removes the category parameter when 'all' is selected
     * 
     * @param {string} category - Category ID to select
     */
    const updateCategory = useCallback((category) => {
        setSelectedCategory(category);

        // Update URL preserving other parameters
        const newParams = new URLSearchParams(searchParams);
        if (category === 'all') {
            newParams.delete('category');
        } else {
            newParams.set('category', category);
        }
        setSearchParams(newParams);
    }, [searchParams, setSearchParams]);

    return (
        <CategoriesContext.Provider 
            value={{ 
                categories, 
                loading, 
                error, 
                selectedCategory,
                updateCategory 
            }}
        >
            {children}
        </CategoriesContext.Provider>
    );
}

/**
 * Custom hook to access the categories context
 * Must be used within a CategoriesProvider component
 * 
 * @returns {Object} The categories context value
 * @throws {Error} If used outside of CategoriesProvider
 */
export function useCategories() {
    const context = useContext(CategoriesContext);
    if (!context) {
        throw new Error('useCategories must be used within a CategoriesProvider');
    }
    return context;
}