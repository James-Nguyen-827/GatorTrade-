import React, { useState } from 'react';
import './navbar.css';

const Navbar = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');

    const categories = [
        { value: 'all', label: 'All Categories' },
        { value: 'electronics', label: 'Electronics' },
        { value: 'books', label: 'Books' },
        { value: 'furniture', label: 'Furniture' },
        { value: 'clothing', label: 'Clothing' }
    ];

    const handleSearch = (e) => {
        e.preventDefault();
        // Update URL with search parameters
        const params = new URLSearchParams(window.location.search);
        params.set('search', searchQuery);
        params.set('category', selectedCategory);
        window.location.href = `/?${params.toString()}`;
    };

    return (
        <nav className="navbar navbar-expand-lg bg-white border-bottom py-3">
            <div className="container">
                <a className="navbar-brand fw-semibold me-4" href="/">SFSU Marketplace</a>

                {/* Search Bar with integrated category dropdown */}
                <div className="d-flex flex-grow-1 me-3">
                    <form className="input-group" onSubmit={handleSearch}>
                        <button 
                            className="btn border dropdown-toggle border-end-0" 
                            type="button" 
                            data-bs-toggle="dropdown" 
                            aria-expanded="false"
                            style={{ 
                                borderRadius: '50px 0 0 50px',
                                borderColor: '#dee2e6',
                                backgroundColor: 'white',
                                color: '#6c757d'
                            }}
                        >
                            {categories.find(cat => cat.value === selectedCategory)?.label}
                        </button>
                        <ul className="dropdown-menu">
                            {categories.map(category => (
                                <li key={category.value}>
                                    <button 
                                        className="dropdown-item" 
                                        type="button"
                                        onClick={() => setSelectedCategory(category.value)}
                                    >
                                        {category.label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                        <input 
                            type="search" 
                            className="form-control border-start-0 border-end-0"
                            placeholder="Search (e.g. CSC 648 book)"
                            aria-label="Search"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            style={{ 
                                boxShadow: 'none',
                                borderColor: '#dee2e6'
                            }}
                        />
                        <button 
                            className="btn border border-start-0" 
                            type="submit"
                            style={{ 
                                borderRadius: '0 50px 50px 0',
                                borderColor: '#dee2e6',
                                backgroundColor: 'white',
                                color: '#6c757d'
                            }}
                        >
                            <i className="bi bi-search"></i>
                        </button>
                    </form>
                </div>

                <div className="d-flex gap-2">
                    {/* Post Button */}
                    <button className="btn btn-primary px-4" style={{ borderRadius: '50px' }}>
                        Post
                    </button>

                    {/* Login Button */}
                    <button className="btn btn-outline-secondary px-4" style={{ borderRadius: '50px' }}>
                        Login
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;