/**
 * Home Page Component
 * 
 * Main landing page of the application that displays:
 * - Product listings with sorting and filtering
 * - Search functionality
 * - Category navigation
 * - Empty states and loading states
 * 
 * Features:
 * - URL parameter synchronization with filters
 * - Responsive product grid layout
 * - Integration with Products and Categories contexts
 * - Search results display
 * 
 * @author Team 3
 * @version 1.0.0
 */

import React, { useEffect, useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
    SortFilterPanel,
    ProductCard,
    LoadingSpinner,
    EmptyState,
    SearchResultsInfo
} from '../components/home';

import { useProducts } from '../contexts/ProductsContext';
import { useCategories } from '../contexts/CategoriesContext';

function Home() {
    // Get all product-related state and functions from context
    const {
        filteredProducts,
        loading,
        error,
        sortBy,
        setSortBy,
        searchQuery,
        setSearchQuery,
        productsData
    } = useProducts();

    const { updateCategory } = useCategories();
    const [searchParams, setSearchParams] = useSearchParams();

    // Sync URL params with app state on mount and URL changes
    useEffect(() => {
        setSortBy(searchParams.get('sort') || 'latest');
        setSearchQuery(searchParams.get('search') || '');
        updateCategory(searchParams.get('category') || 'all');
    }, [searchParams]);
    
    // Memoized sort handler to prevent unnecessary re-renders
    const handleSortChange = useCallback((event) => {
        const newValue = event.target.value;
        setSortBy(newValue);
        const newParams = new URLSearchParams(searchParams);
        newParams.set('sort', newValue);
        setSearchParams(newParams);
    }, [searchParams, setSortBy, setSearchParams]);

    // Memoized content rendering based on loading, error, and product states
    const content = useMemo(() => {
        if (loading) return <LoadingSpinner />;
        
        if (error) {
            return (
                <div className="col-12">
                    <div className="alert alert-danger" role="alert">
                        {error}
                    </div>
                </div>
            );
        }
        
        if (filteredProducts.length === 0) {
            return <EmptyState searchQuery={searchQuery} />;
        }
        
        return filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
        ));
    }, [loading, error, filteredProducts, searchQuery]);

    return (
        <div className="container" style={{maxWidth: '1000px'}}>
            {/* Page Header */}
            <div className="row">
                <div className="col-12 my-4">
                    <h1 className="fw-light text-center display-6 py-4">SFSU-exclusive marketplace designed to buy and sell</h1>
                </div>
            </div>

            {/* Search Results and Sorting Controls */}
            <div className="d-flex justify-content-between align-items-start">
                <div className="flex-grow-1">
                    <SearchResultsInfo 
                        count={productsData.count}
                        totalCount={productsData.totalCount}
                        searchQuery={searchQuery}
                    />
                </div>
                <SortFilterPanel 
                    sortBy={sortBy}
                    onSortChange={handleSortChange}
                />
            </div>

            {/* Product Grid Layout */}
            <div className="row py-4">
                <div className="" >
                    <div className="row">
                        {content}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Home;
