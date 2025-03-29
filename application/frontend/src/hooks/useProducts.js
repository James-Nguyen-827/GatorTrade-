import { useState, useEffect } from 'react';
import { mockProducts } from '../mocks/productsData';

export function useProducts(selectedCategory, sortBy, filters) {
    const [allProducts, setAllProducts] = useState([]);
    const [displayedProducts, setDisplayedProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [totalProducts, setTotalProducts] = useState(0);

    // Load products once when component mounts
    useEffect(() => {
        const loadProducts = async () => {
            try {
                setLoading(true);
                await new Promise(resolve => setTimeout(resolve, 100));
                setAllProducts(mockProducts);
                setTotalProducts(mockProducts.length);
                setError(null);
            } catch (err) {
                setError('Failed to load products. Please try again later.');
                setAllProducts([]);
                setTotalProducts(0);
            } finally {
                setLoading(false);
            }
        };

        loadProducts();
    }, []); // Empty dependency array - only run once

    // Separate useEffect for filtering and sorting
    useEffect(() => {
        if (!allProducts.length) return; // Don't run if no products loaded yet

        let filtered = [...allProducts];

        // Apply search filter
        if (filters.search) {
            filtered = filtered.filter(product => 
                product.name.toLowerCase().includes(filters.search.toLowerCase()) ||
                product.description.toLowerCase().includes(filters.search.toLowerCase())
            );
        }

        // Apply category filter
        if (selectedCategory !== 'all') {
            filtered = filtered.filter(product => 
                product.categoryId === selectedCategory
            );
        }

        // Apply price filter
        if (filters.price !== 'all') {
            switch (filters.price) {
                case '0-50':
                    filtered = filtered.filter(product => product.price <= 50);
                    break;
                case '51-100':
                    filtered = filtered.filter(product => product.price > 50 && product.price <= 100);
                    break;
                case '101+':
                    filtered = filtered.filter(product => product.price > 100);
                    break;
                default:
                    break;
            }
        }

        // Apply sorting
        switch (sortBy) {
            case 'price_asc':
                filtered.sort((a, b) => a.price - b.price);
                break;
            case 'price_desc':
                filtered.sort((a, b) => b.price - a.price);
                break;
            case 'name':
                filtered.sort((a, b) => a.name.localeCompare(b.name));
                break;
            default:
                break;
        }

        setDisplayedProducts(filtered);
    }, [allProducts, selectedCategory, sortBy, filters]); // Add dependencies

    return { displayedProducts, loading, error, totalProducts };
} 