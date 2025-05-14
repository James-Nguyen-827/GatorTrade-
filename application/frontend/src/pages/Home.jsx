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

import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import SortFilterPanel from '../components/home/SortFilterPanel';
import ProductCard from '../components/home/ProductCard';

import { useProducts } from '../contexts/ProductsContext';
import { useCategories } from '../contexts/CategoriesContext';

function Home() {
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

    const { categories, selectedCategory, updateCategory } = useCategories();
    const [searchParams, setSearchParams] = useSearchParams();

    // Sync URL parameters with state on mount and when URL changes
    useEffect(() => {
        setSortBy(searchParams.get('sort') || 'latest');
        setSearchQuery(searchParams.get('search') || '');
        updateCategory(searchParams.get('category') || 'all');
    }, [searchParams]);
    
    // Sorting logic
    const handleSortChange = (event) => {
        const newValue = event.target.value;
        setSortBy(newValue);
        const newParams = new URLSearchParams(searchParams);
        newParams.set('sort', newValue);
        setSearchParams(newParams);
    };

    const handleCategoryChange = (value) => {
        updateCategory(value);
        const newParams = new URLSearchParams(searchParams);
        newParams.set('category', value);
        setSearchParams(newParams);
    };

    // Home page states
    const renderEmptyState = () => {
        return (
            <div className="col-12 text-center py-5">
                {searchQuery ? (
                    <>
                        <h4 className="text-muted">No results found</h4>
                        <p className="text-muted">Try adjusting your search or filters</p>
                    </>
                ) : (
                    <>
                        <h4 className="text-muted">No products available</h4>
                        <p className="text-muted">Be the first to post a product!</p>
                    </>
                )}
            </div>
        );
    };

    // Render products logic
    const renderProducts = () => (
        <>
            {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
            ))}
        </>
    );

    return (
        <div className="container-fluid">
            {/* Course Title */}
            <div className="row">
                <div className="col-12 my-4">
                    <h1 className="fw-bold">SFSU-exclusive marketplace designed to buy and sell</h1>
                </div>
            </div>

            <div className="d-flex justify-content-between align-items-center mb-3">
                <div>
                    {searchQuery && (
                        <h6 className="text-muted mb-0">
                            Showing {productsData.count} {productsData.count === 1 ? 'result' : 'results'}
                            {' '}out of {productsData.totalCount} for "{searchQuery}"
                        </h6>
                    )}
                </div>
                <div>
                    <SortFilterPanel 
                        sortBy={sortBy}
                        onSortChange={handleSortChange}
                    />
                </div>
            </div>

            <div className="row mt-4">
                <div className="col-md-4"></div>
                <div className="col-md-8">
                    <div className="row">
                        {loading ? (
                            <div className="col-12 text-center py-5">
                                <div className="spinner-border text-primary" role="status">
                                    <span className="visually-hidden">Loading...</span>
                                </div>
                            </div>
                        ) : error ? (
                            <div className="col-12">
                                <div className="alert alert-danger" role="alert">
                                    {error}
                                </div>
                            </div>
                        ) : filteredProducts.length === 0 ? (
                            renderEmptyState()
                        ) : (
                            renderProducts()
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Home;
