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
        filters,
        setFilters,
        setSortBy,
        searchQuery,
        setSearchQuery,
        productsData
    } = useProducts();

    const { categories, selectedCategory, updateCategory } = useCategories();

    // Sync URL parameters with state on mount and when URL changes
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        setSortBy(params.get('sort') || 'latest');
        setFilters({
            price: params.get('price') || 'all'
        });
        setSearchQuery(params.get('search') || '');
        updateCategory(params.get('category') || 'all');
    }, []);
    

    // Sorting and filtering logic
    const handleSortChange = (event) => {
        setSortBy(event.target.value);
        const params = new URLSearchParams(window.location.search);
        params.set('sort', event.target.value);
        window.history.pushState({}, '', `?${params.toString()}`);
    };

    const handleFilterChange = (type, value) => {
        const params = new URLSearchParams(window.location.search);

        if (type === 'category') {
            updateCategory(value);
            params.set('category', value);
        } else {
            setFilters(prev => ({ ...prev, [type]: value }));
            params.set(type, value);
        }

        window.history.pushState({}, '', `?${params.toString()}`);
    };

    // Home page states
    const renderEmptyState = () => {
        return (
            <div className="col-12 text-center py-5">
                {filters.search ? (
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
            {searchQuery && (
                <h6 className="text-muted mb-3">
                    Showing {productsData.count} {productsData.count === 1 ? 'result' : 'results'}
                    {' '}out of {productsData.totalCount} for "{searchQuery}"
                </h6>
            )}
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
                    <p className="text-muted">CSC 648/848 Spring 2025 Team 3</p>
                    <h1 className="fw-bold">SFSU-exclusive marketplace designed to buy and sell</h1>
                </div>
            </div>

            <div className="row mt-4">
                <SortFilterPanel 
                    sortBy={sortBy}
                    filters={filters}
                    selectedCategory={selectedCategory}
                    categories={categories}
                    onSortChange={handleSortChange}
                    onFilterChange={handleFilterChange}
                />

                <div className="col-md-9">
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
