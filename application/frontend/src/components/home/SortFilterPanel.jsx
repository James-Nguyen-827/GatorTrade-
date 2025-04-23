/**
 * Sort and Filter Panel Component
 * 
 * Product filtering and sorting interface with the following features:
 * - Category filtering
 * - Price range filtering
 * - Sort options (latest, price, etc.)
 * - URL parameter synchronization
 * 
 * The component includes:
 * - Filter controls
 * - Sort dropdown
 * - Category selection
 * - URL state management
 * - Responsive layout
 * 
 * @author Team 3
 * @version 1.0.0
 */

import React from 'react';

const SortFilterPanel = ({ sortBy, filters, categories, selectedCategory, onSortChange, onFilterChange }) => {
  return (
    <div className="col-md-3 mb-4 mb-md-0">
      <div className="bg-light p-3 rounded">
        <h5 className="mb-3">Sort by</h5>
        <select 
          className="form-select mb-4"
          value={sortBy}
          onChange={onSortChange}
        >
          <option value="name">Name</option>
        </select>

        <h5 className="mb-3">Filter by</h5>
        <div className="mb-3">
          <select 
            className="form-select mb-2"
            value={filters.price || 'all'}
            onChange={(e) => onFilterChange('price', e.target.value)}
          >
            <option value="all">Price (Any)</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>

          <select 
            className="form-select mb-2"
            value={filters.date || 'all'}
            onChange={(e) => onFilterChange('date', e.target.value)}
          >
            <option value="all">Date Added (Any)</option>
            <option value="date_asc">Date: Oldest First</option>
            <option value="date_desc">Date: Newest First</option>
          </select>

          <select 
            className="form-select"
            value={selectedCategory}
            onChange={(e) => onFilterChange('category', e.target.value)}
          >
            <option value="all">Category (Any)</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default SortFilterPanel;
