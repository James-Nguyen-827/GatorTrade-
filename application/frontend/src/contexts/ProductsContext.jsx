import React, { createContext, useContext, useEffect, useState } from 'react';
import { useCategories } from './CategoriesContext';

const ProductsContext = createContext();

export const ProductsProvider = ({ children }) => {
    const { selectedCategory } = useCategories();

    // State
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState('latest');
    const [filters, setFilters] = useState({
        price: 'all',
    });

    // Fetch products whenever search or category changes
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                let url;

                if (searchQuery.trim() !== '') {
                    url = `http://localhost:3001/proxy?url=http://3.84.157.161:3000/api/products/search?query=${encodeURIComponent(searchQuery)}`;
                } else if (selectedCategory !== 'all') {
                    url = `http://localhost:3001/proxy?url=http://3.84.157.161:3000/api/products/category/${selectedCategory}`;
                } else {
                    url = `http://localhost:3001/proxy?url=http://3.84.157.161:3000/api/products/`;
                }

                const response = await fetch(url);
                const data = await response.json();
                setProducts(data);
                setError(null);
            } catch (err) {
                console.error('Error fetching products:', err);
                setError('Failed to load products.');
                setProducts([]);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [searchQuery, selectedCategory]);

    // Local filtering and sorting
    useEffect(() => {
        let result = [...products];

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
    }, [products, filters.price, sortBy]);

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
