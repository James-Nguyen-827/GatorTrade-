import React, { createContext, useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_URL } from '../utils/constants';

const CategoriesContext = createContext();

export const CategoriesProvider = ({ children }) => {
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    // Load initial category from URL on mount
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const categoryFromUrl = params.get('category') || 'all';
        setSelectedCategory(categoryFromUrl);
    }, []);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                setLoading(true);
                // Replace this with your actual API call
                const response = await fetch(`http://localhost:3001/proxy?url=http://3.84.157.161:3000/api/categories/`);
                const data = await response.json();

                console.log(data)
                setCategories(data);
            } catch (err) {
                setError('Failed to load categories');
                // Fallback categories in case of error
                // ?
            } finally {
                setLoading(false);
            }
        };

        fetchCategories();
    }, []);

    const updateCategory = (category) => {
        setSelectedCategory(category);

        // Update URL
        const params = new URLSearchParams(window.location.search);
        params.set('category', category);

        // Preserve other parameters like search query
        navigate(`?${params.toString()}`, { replace: true });
    };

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

export function useCategories() {
    const context = useContext(CategoriesContext);
    if (!context) {
        throw new Error('useCategories must be used within a CategoriesProvider');
    }
    return context;
}