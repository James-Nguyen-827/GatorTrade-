import React, { createContext, useContext, useEffect, useState } from 'react';
import { useCategories } from './CategoriesContext';
import { API_URL } from '../utils/constants';

const ProductsContext = createContext();

export const ProductsProvider = ({ children }) => {
    const { selectedCategory } = useCategories();

    // State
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
    const [filters, setFilters] = useState({
        price: 'all',
        date: 'all'
    });

    // Fetch products whenever search or category changes
    useEffect(() => {
        const constructProductsUrl = () => {
            let url;

            if (searchQuery.trim() !== '') { 
                url = `${API_URL}/api/products/search/all?query=${encodeURIComponent(searchQuery)}`;
            } else if (selectedCategory !== 'all') {
                url = `${API_URL}/api/products/category/${selectedCategory}`;
            } else {
                url = `${API_URL}/api/products/`;
            }


            console.log(url);
            
            return url;
        };

        const fetchProducts = async () => {
            setLoading(true);
            setError(null);
            
            try {
                const url = constructProductsUrl();
                const response = await fetch(url);
                
                if (!response.ok) {
                    console.error('Error fetching products:', response);
                }
                
                const data = await response.json();
                setProductsData(data); // Store the entire response
            } catch (err) {
                console.error('Error fetching products:', err);
                setError('Failed to load products. Please try again later.');
                setProductsData({
                    data: [],
                    count: 0,
                    totalCount: 0,
                    searchQuery: ''
                });
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [searchQuery, selectedCategory]);

    // Local filtering and sorting
    useEffect(() => {
        let result = [...productsData.data];

        // Skip processing if data is empty
        if (result.length === 0) return;

        // Convert prices to numbers once
        result = result.map(product => ({
            ...product,
            numericPrice: parseFloat(product.price)
        }));

        // Apply active sort
        const activeSortType = filters.price !== 'all' ? filters.price : 
                             filters.date !== 'all' ? filters.date :
                             sortBy;

        switch (activeSortType) {
            case 'price_asc':
                result.sort((a, b) => a.numericPrice - b.numericPrice);
                break;
            case 'price_desc':
                result.sort((a, b) => b.numericPrice - a.numericPrice);
                break;
            case 'date_asc':
                result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
                break;
            case 'date_desc':
                result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
                break;
            case 'name':
                result.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'latest':
            default:
                result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
                break;
        }

        // Clean up temporary fields
        result = result.map(({ numericPrice, ...product }) => product);

        setProductsData(prevData => ({
            ...prevData,
            data: result
        }));
    }, [filters.price, filters.date, sortBy]); // Remove productsData.data from dependencies

    // Add this new effect to handle URL updates
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        
        // Update URL when search changes
        if (searchQuery.trim() === '') {
            params.delete('search');
        } else {
            params.set('search', searchQuery);
        }

        // Update the URL without reloading the page
        const newUrl = `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}`;
        window.history.replaceState({}, '', newUrl);
    }, [searchQuery]);

    // Add this effect to handle initial URL params
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const searchParam = params.get('search');
        
        // Only update search if it's different from current state
        if (searchParam !== searchQuery) {
            setSearchQuery(searchParam || '');
        }
    }, []);

    return (
        <ProductsContext.Provider value={{
            products: productsData.data,
            filteredProducts: productsData.data,
            loading,
            error,
            sortBy,
            filters,
            searchQuery,
            productsData,
            setFilters,
            setSortBy,
            setSearchQuery
        }}>
            {children}
        </ProductsContext.Provider>
    );
};

export function useProducts() {
    const context = useContext(ProductsContext);
    if (!context) {
        throw new Error('useProducts must be used within a ProductsProvider');
    }
    return context;
}
