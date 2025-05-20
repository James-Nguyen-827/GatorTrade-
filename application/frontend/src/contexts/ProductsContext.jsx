/**
 * Products Context
 * 
 * Manages the global state for products including:
 * - Product fetching and caching
 * - Search functionality
 * - Category filtering
 * - Sorting (price, date)
 * - URL synchronization
 * 
 * @author Team 3
 * @version 1.0.0
 */

import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useCategories } from './CategoriesContext';
import apiClient from '../utils/apiClient';

const ProductsContext = createContext();

export const ProductsProvider = ({ children }) => {
    const { selectedCategory } = useCategories();
    const [searchParams, setSearchParams] = useSearchParams();

    // Initialize state with default values
    const [productsData, setProductsData] = useState({
        data: [],
        count: 0,
        totalCount: 0,
        searchQuery: ''
    });
    
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState('latest');

    // Memoize sorted products to prevent unnecessary re-computations
    const sortedProducts = useMemo(() => {
        const result = [...productsData.data];

        if (result.length === 0) return [];

        // Sort products based on selected criteria
        switch (sortBy) {
            case 'price_asc':
                return result.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
            case 'price_desc':
                return result.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
            case 'latest':
            default:
                return result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        }
    }, [sortBy, productsData.data]);

    /**
     * Constructs the API endpoint URL based on current search and category filters
     * @returns {string} The API endpoint URL
     */
    const constructProductsUrl = useCallback(() => {
        if (searchQuery.trim() !== '') {

            const searchParams = new URLSearchParams();

            searchParams.append('query', searchQuery);

            if (selectedCategory !== 'all') {
                searchParams.append('categoryId', selectedCategory);
            }
            
            return `/api/products/search/all?${searchParams.toString()}`;
        } else if (selectedCategory !== 'all') {
            return `/api/products/category/${selectedCategory}`;
        } else {
            return '/api/products/';
        }

    }, [searchQuery, selectedCategory]);

    // Fetch products when search query or category changes
    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            setError(null);
            
            try {
                const url = constructProductsUrl();
                const { data } = await apiClient.get(url);

                const approvedProducts = data.data.filter(product => product.status === "Approved");


                console.log(approvedProducts);

                setProductsData({
                    data: approvedProducts,
                    count: approvedProducts.length, 
                    totalCount: data.count, 
                    searchQuery: searchQuery 
                });
            } catch (err) {
                console.error('Error fetching products:', err);
                setError('Failed to load products. Please try again later.');
                setProductsData({
                    data: [],
                    count: 0,
                    totalCount: 0,
                    searchQuery: searchQuery 
                });
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [searchQuery, selectedCategory]);

    // Sync search query with URL parameters
    useEffect(() => {
        const newParams = new URLSearchParams(searchParams);
        if (searchQuery.trim() === '') {
            newParams.delete('search');
        } else {
            newParams.set('search', searchQuery);
        }
        setSearchParams(newParams);
    }, [searchQuery, setSearchParams]);

    // Load initial search query from URL
    useEffect(() => {
        const searchParam = searchParams.get('search');
        if (searchParam !== searchQuery) {
            setSearchQuery(searchParam || '');
        }
    }, [searchParams]);

    return (
        <ProductsContext.Provider value={{
            products: productsData.data,
            filteredProducts: sortedProducts,
            loading,
            error,
            sortBy,
            searchQuery,
            productsData,
            setSortBy,
            setSearchQuery
        }}>
            {children}
        </ProductsContext.Provider>
    );
};

/**
 * Custom hook to access the products context
 * @returns {Object} Products context value
 * @throws {Error} If used outside of ProductsProvider
 */
export function useProducts() {
    const context = useContext(ProductsContext);
    if (!context) {
        throw new Error('useProducts must be used within a ProductsProvider');
    }
    return context;
}
