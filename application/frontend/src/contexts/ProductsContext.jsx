import React, { createContext, useContext, useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useCategories } from './CategoriesContext';
import { API_URL } from '../utils/constants';

const ProductsContext = createContext();

export const ProductsProvider = ({ children }) => {
    const { selectedCategory } = useCategories();
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();

    // State
    const [productsData, setProductsData] = useState({
        data: [],
        count: 0,
        totalCount: 0,
        searchQuery: ''
    });
    const [sortedProducts, setSortedProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState('latest');

    // Fetch products whenever search or category changes
    useEffect(() => {
        const constructProductsUrl = () => {
            let url;

            if (searchQuery.trim() !== '') { 
                url = `${API_URL}/api/products/search/all?query=${encodeURIComponent(searchQuery)}&categoryId=${selectedCategory}`;
            } else if (selectedCategory !== 'all') {
                url = `${API_URL}/api/products/category/${selectedCategory}`;
            } else {
                url = `${API_URL}/api/products/`;
            }
        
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
                setProductsData(data);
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

    // Local sorting
    useEffect(() => {
        let result = [...productsData.data];

        // Skip processing if data is empty
        if (result.length === 0) {
            setSortedProducts([]);
            return;
        }

        // Apply sorting
        switch (sortBy) {
            case 'price_asc':
                result.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
                break;
            case 'price_desc':
                result.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
                break;
            case 'latest':
            default:
                result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
                break;
        }

        setSortedProducts(result);
    }, [sortBy, productsData.data]);

    // Update URL when search changes
    useEffect(() => {
        const newParams = new URLSearchParams(searchParams);
        if (searchQuery.trim() === '') {
            newParams.delete('search');
        } else {
            newParams.set('search', searchQuery);
        }
        setSearchParams(newParams);
    }, [searchQuery, setSearchParams]);

    // Handle initial URL params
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

export function useProducts() {
    const context = useContext(ProductsContext);
    if (!context) {
        throw new Error('useProducts must be used within a ProductsProvider');
    }
    return context;
}
