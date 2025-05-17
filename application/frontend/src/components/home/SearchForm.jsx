/**
 * Search Form Component
 * 
 * A comprehensive search interface that combines category selection and text search
 * functionality. The component provides a user-friendly way to search for products
 * with the following features:
 * 
 * Features:
 * - Category dropdown for filtering search results
 * - Real-time search input validation
 * - Custom clear button for search input
 * - Responsive design that works on all screen sizes
 * - Visual feedback for invalid input
 * 
 * State Management:
 * - Local search state for immediate input updates
 * - Validation state for input feedback
 * - Synchronized with global search state
 * 
 * Validation Rules:
 * - Allows empty searches
 * - Prevents leading whitespace
 * - Enforces alphanumeric characters only
 * - Maximum length of 40 characters
 * 
 * @component
 * @requires react
 * @requires react-router-dom
 * @requires prop-types
 * 
 * @param {Object} props
 * @param {Array<{id: string|number, name: string}>} props.categories - List of available categories
 * @param {string|number} props.selectedCategory - Currently selected category ID
 * @param {Function} props.updateCategory - Callback to update selected category
 * @param {boolean} props.loading - Loading state for categories
 * @param {string} props.searchQuery - Current search query
 * @param {Function} props.setSearchQuery - Callback to update search query
 * 
 * @example
 * ```jsx
 * <SearchForm
 *   categories={categories}
 *   selectedCategory="all"
 *   updateCategory={handleCategoryUpdate}
 *   loading={false}
 *   searchQuery=""
 *   setSearchQuery={handleSearchUpdate}
 * />
 * ```
 * 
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