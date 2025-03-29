import React, { useState, useEffect } from 'react';

function Home() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [sortBy, setSortBy] = useState('latest');
    const [filters, setFilters] = useState({
        price: 'all',
        dateAdded: 'all',
        category: 'all'
    });

    // Get URL parameters
    const getUrlParams = () => {
        const params = new URLSearchParams(window.location.search);
        return {
            search: params.get('search') || '',
            category: params.get('category') || 'all'
        };
    };

    // Update filters when URL changes
    useEffect(() => {
        const { search, category } = getUrlParams();
        if (category) {
            setFilters(prev => ({
                ...prev,
                category: category
            }));
        }
        fetchProducts(search);
    }, [window.location.search]);

    // Fetch products when filters/sort change
    useEffect(() => {
        const { search } = getUrlParams();
        fetchProducts(search);
    }, [sortBy, filters]);

    const fetchProducts = async (searchQuery = '') => {
        try {
            setLoading(true);
            // Build query parameters
            const queryParams = new URLSearchParams({
                sort: sortBy,
                price: filters.price,
                dateAdded: filters.dateAdded,
                category: filters.category,
                search: searchQuery || ''
            });

            // Replace with your actual API endpoint
            const response = await fetch(`http://localhost:3001/api/products?${queryParams}`);
            
            if (!response.ok) {
                throw new Error('Failed to fetch products');
            }
            
            const data = await response.json();
            setProducts(data);
            setError(null);
        } catch (err) {
            setError('Failed to load products. Please try again later.');
            setProducts([]);
        } finally {
            setLoading(false);
        }
    };

    const handleSortChange = (event) => {
        setSortBy(event.target.value);
    };

    const handleFilterChange = (type, value) => {
        setFilters(prev => ({
            ...prev,
            [type]: value
        }));
    };

    return (
        <div className="container-fluid">
            {/* Main content area with sidebar and products */}
            <div className="row mt-4">
                {/* Sidebar */}
                <div className="col-md-3 mb-4 mb-md-0">
                    <div className="bg-light p-3 rounded">
                        <h5 className="mb-3">Sort by</h5>
                        <select 
                            className="form-select mb-4"
                            value={sortBy}
                            onChange={handleSortChange}
                        >
                            <option value="latest">Latest</option>
                            <option value="price_asc">Price: Low to High</option>
                            <option value="price_desc">Price: High to Low</option>
                            <option value="name">Name</option>
                        </select>

                        <h5 className="mb-3">Filter by</h5>
                        <div className="mb-3">
                            <select 
                                className="form-select mb-2"
                                value={filters.price}
                                onChange={(e) => handleFilterChange('price', e.target.value)}
                            >
                                <option value="all">Price (Any)</option>
                                <option value="0-50">$0-$50</option>
                                <option value="51-100">$51-$100</option>
                                <option value="101+">$101+</option>
                            </select>
                            
                            <select 
                                className="form-select mb-2"
                                value={filters.dateAdded}
                                onChange={(e) => handleFilterChange('dateAdded', e.target.value)}
                            >
                                <option value="all">Date Added (Any)</option>
                                <option value="today">Today</option>
                                <option value="this_week">This Week</option>
                                <option value="this_month">This Month</option>
                            </select>

                            <select 
                                className="form-select"
                                value={filters.category}
                                onChange={(e) => handleFilterChange('category', e.target.value)}
                            >
                                <option value="all">Category (Any)</option>
                                <option value="electronics">Electronics</option>
                                <option value="books">Books</option>
                                <option value="furniture">Furniture</option>
                                <option value="clothing">Clothing</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Products Grid */}
                <div className="col-md-9">
                    <div className="row g-4">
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
                        ) : products.length === 0 ? (
                            <div className="col-12 text-center py-5">
                                <h4 className="text-muted">No products available</h4>
                                <p className="text-muted">Be the first to post a product!</p>
                            </div>
                        ) : (
                            products.map(product => (
                                <div key={product.id} className="col-md-6 col-lg-4">
                                    <div className="card h-100 shadow-sm">
                                        <div className="bg-light" style={{ height: '200px' }}>
                                            <img 
                                                src={product.image || '/placeholder.png'} 
                                                className="card-img-top h-100 w-100"
                                                alt={product.title}
                                                style={{ objectFit: 'cover' }}
                                            />
                                        </div>
                                        <div className="card-body">
                                            <h5 className="card-title">{product.title}</h5>
                                            <p className="card-text text-muted small">{product.description}</p>
                                            <p className="card-text text-muted" style={{ fontSize: '0.8rem' }}>{product.category}</p>
                                            <div className="d-flex justify-content-between align-items-center">
                                                <span className="h5 mb-0">${product.price}</span>
                                                <button 
                                                    className="btn btn-outline-primary btn-sm"
                                                    onClick={() => window.location.href = `/product/${product.id}`}
                                                >
                                                    View More
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Home;
  