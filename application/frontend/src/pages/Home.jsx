import React, { useState, useEffect } from 'react';
import SortFilterPanel from '../components/SortFilterPanel';
import ProductCard from '../components/ProductCard';
import { useProducts } from '../hooks/useProducts';
import { useCategories } from '../contexts/CategoriesContext';

function Home() {
    const [sortBy, setSortBy] = useState('latest');
    const [filters, setFilters] = useState({
        price: 'all',
        dateAdded: 'all',
        search: ''
    });
    
    const { categories, selectedCategory, updateCategory } = useCategories();
    const { displayedProducts, loading, error } = useProducts(selectedCategory, sortBy, filters);

    // Sync URL parameters with state on mount and when URL changes
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        setSortBy(params.get('sort') || 'latest');
        setFilters({
            price: params.get('price') || 'all',
            dateAdded: params.get('dateAdded') || 'all',
            search: params.get('search') || ''
        });
    }, [window.location.search]);

    // Sorting and filtering logic
    const handleSortChange = (event) => {
        setSortBy(event.target.value);
        const params = new URLSearchParams(window.location.search);
        params.set('sort', event.target.value);
        window.history.pushState({}, '', `?${params.toString()}`);
    };

    const handleFilterChange = (type, value) => {
        if (type === 'category') {
            updateCategory(value);
        } else {
            setFilters(prev => ({ ...prev, [type]: value }));
            const params = new URLSearchParams(window.location.search);
            params.set(type, value);
            window.history.pushState({}, '', `?${params.toString()}`);
        }
    };

    // Home page states
    const renderLoadingState = () => (
        <div className="col-12 text-center py-5">
            <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
            </div>
        </div>
    );

    const renderErrorState = () => (
        <div className="col-12">
            <div className="alert alert-danger" role="alert">
                {error}
            </div>
        </div>
    );

    const renderEmptyState = () => {
        const searchQuery = new URLSearchParams(window.location.search).get('search');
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
    const renderResultsCount = () => {        
        const searchQuery = new URLSearchParams(window.location.search).get('search');
        
        // Only show count if there's a search query
        if (searchQuery) {
            return (
                <h6 className="text-muted mb-3">
                    Showing {displayedProducts.length} {displayedProducts.length === 1 ? 'result' : 'results'}
                    {' '}for "{searchQuery}"
                </h6>
            );
        }
        
        return null;
    };

    const renderProducts = () => {
        return (
            (
                <>
                {renderResultsCount()}

                {displayedProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
                </>
            )
        )
    }

    return (
        <div className="container-fluid">
            {/* Course Title */}
            <div className="row">
                <div className="col-12 text-center my-4">
                    <h2 className="fw-bold">CSC 648/848 Spring 2025 Team 3</h2>
                </div>
            </div>

            <div className="row mt-4">
                <SortFilterPanel 
                    sortBy={sortBy}
                    filters={{ ...filters, category: selectedCategory }}
                    categories={categories}
                    onSortChange={handleSortChange}
                    onFilterChange={handleFilterChange}
                />

                <div className="col-md-9">
                    <div className="row">
                        {loading ? renderLoadingState() 
                         : error ? renderErrorState()
                         : displayedProducts.length === 0 ? renderEmptyState()
                         : renderProducts()}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Home;
  