/**
 * Search Form Component
 * Handles the search functionality with category selection and input validation
 * 
 * @component
 * @author Team 3
 * @version 1.0.0
 */

import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';

const SearchForm = ({ 
    categories, 
    selectedCategory, 
    updateCategory, 
    loading,
    searchQuery,
    setSearchQuery
}) => {
    const [localSearch, setLocalSearch] = useState('');
    const [isValid, setIsValid] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        setLocalSearch(searchQuery);
    }, [searchQuery]);

    const validateSearch = (value) => {
        // Allow empty searches
        if (value.trim() === '') return true;
        
        // Check for leading whitespace
        if (value.startsWith(' ')) return false;
        
        // For non-empty searches, validate alphanumeric with max 40 chars
        const alphanumericRegex = /^[a-zA-Z0-9][a-zA-Z0-9\s]{0,39}$/;
        return alphanumericRegex.test(value);
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (!validateSearch(localSearch)) {
            return;
        }
        
        setSearchQuery(localSearch);
        const params = new URLSearchParams(window.location.search);
        params.set('search', localSearch);
        params.set('category', selectedCategory);
        navigate(`/?${params.toString()}`);
    };

    const handleSearchChange = (e) => {
        const value = e.target.value;
        setLocalSearch(value);
        setIsValid(validateSearch(value));
    };

    const handleClear = () => {
        setLocalSearch('');
        setSearchQuery('');
        setIsValid(true);
    };

    const selectedCategoryName = 
        categories.find(cat => String(cat.id) === String(selectedCategory))?.name || 'All';

    return (
        <form className="search-form" onSubmit={handleSearch}>
            <div className="input-group">
                <button
                    className="btn category-dropdown-btn"
                    type="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                >
                    <span>{selectedCategoryName}</span>
                    <i className="bi bi-chevron-down category-dropdown-icon"></i>
                </button>

                <ul className="dropdown-menu">
                    <li>
                        <button
                            className={`dropdown-item ${selectedCategory === 'all' ? 'active' : ''}`}
                            type="button"
                            onClick={() => updateCategory('all')}
                        >
                            All
                        </button>
                    </li>
                    {loading ? (
                        <li><span className="dropdown-item">Loading...</span></li>
                    ) : (
                        categories.map(category => (
                            <li key={category.id}>
                                <button
                                    className={`dropdown-item ${selectedCategory === category.id ? 'active' : ''}`}
                                    type="button"
                                    onClick={() => updateCategory(category.id)}
                                >
                                    {category.name}
                                </button>
                            </li>
                        ))
                    )}
                </ul>

                <div className="search-input-container">
                    <input
                        type="search"
                        className="form-control search-input"
                        placeholder="Search (e.g. CSC 648 book)"
                        aria-label="Search"
                        value={localSearch}
                        onChange={handleSearchChange}
                    />
                    {localSearch && (
                        <button
                            type="button"
                            className="clear-button"
                            onClick={handleClear}
                            aria-label="Clear search"
                        >
                            <i className="bi bi-x"></i>
                        </button>
                    )}
                </div>

                <button
                    className="btn search-submit-btn"
                    type="submit"
                >
                    <i className="bi bi-search"></i>
                </button>
            </div>
            
            {!isValid && localSearch && (
                <div className="alert alert-danger validation-alert" role="alert">
                    Please enter 1-40 alphanumeric characters only
                </div>
            )}
        </form>
    );
};

SearchForm.propTypes = {
    categories: PropTypes.arrayOf(
        PropTypes.shape({
            id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
            name: PropTypes.string.isRequired
        })
    ).isRequired,
    selectedCategory: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    updateCategory: PropTypes.func.isRequired,
    loading: PropTypes.bool.isRequired,
    searchQuery: PropTypes.string.isRequired,
    setSearchQuery: PropTypes.func.isRequired
};

export default SearchForm; 