import React, { createContext, useContext, useEffect, useState } from 'react';
import { useCategories } from './CategoriesContext';

const ProductsContext = createContext();

export const ProductsProvider = ({ children }) => {

    // Product mangement
    const { selectedCategory } = useCategories();
    const [products, setProducts] = useState([]);

    // Product search
    const [searchQuery, setSearchQuery] = useState('');

    // Product filtering and sorting
    const [sortBy, setSortBy] = useState('latest');
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [filters, setFilters] = useState({
        price: 'all',
    });

    // Product state
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);


    // Fetch products when search changes
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
    
                let response;
                if (searchQuery.trim() !== '') {

                    // Use actual search endpoint
                    const searchUrl = `http://localhost:3001/proxy?url=http://3.84.157.161:3000/api/products/search?query=${encodeURIComponent(searchQuery)}`;
                    response = await fetch(searchUrl);
                } else {
                    // Use regular products endpoint
                    const productsUrl = `http://localhost:3001/proxy?url=http://3.84.157.161:3000/api/products/`;
                    response = await fetch(productsUrl);
                }
    
                const data = await response.json();

                setProducts(data);
                setError(null);
            } catch (err) {
                setError('Failed to load products.');
                setProducts([]);
            } finally {
                setLoading(false);
            }
        };
    
        fetchProducts();
    }, [searchQuery]);
    

    // Local filtering and sorting
    useEffect(() => {
        let result = [...products];

        // Filter by category from context
        if (selectedCategory !== 'all') {
            result = result.filter(p => String(p.categoryId) === String(selectedCategory));
        }

        // Filter by price
        if (filters.price !== 'all') {
            switch (filters.price) {
                case '0-50':
                    result = result.filter(p => p.price <= 50);
                    break;
                case '51-100':
                    result = result.filter(p => p.price > 50 && p.price <= 100);
                    break;
                case '101+':
                    result = result.filter(p => p.price > 100);
                    break;
            }
        }

        // Sort
        switch (sortBy) {
            case 'price_asc':
                result.sort((a, b) => a.price - b.price);
                break;
            case 'price_desc':
                result.sort((a, b) => b.price - a.price);
                break;
            case 'name':
                result.sort((a, b) => a.name.localeCompare(b.name));
                break;
        }

        setFilteredProducts(result);
    }, [products, filters.price, sortBy, selectedCategory]);

    return (
        <ProductsContext.Provider value={{
            products,
            filteredProducts,
            loading,
            error,
            sortBy,
            filters,
            searchQuery,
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
