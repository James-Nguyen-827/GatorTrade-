import React from 'react';

const SortFilterPanel = ({ sortBy, filters, onSortChange, onFilterChange }) => {
  return (
    <div className="col-md-3 mb-4 mb-md-0">
      <div className="bg-light p-3 rounded">
        <h5 className="mb-3">Sort by</h5>
        <select 
          className="form-select mb-4"
          value={sortBy}
          onChange={onSortChange}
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
            onChange={(e) => onFilterChange('price', e.target.value)}
          >
            <option value="all">Price (Any)</option>
            <option value="0-50">$0-$50</option>
            <option value="51-100">$51-$100</option>
            <option value="101+">$101+</option>
          </select>
          
          <select 
            className="form-select mb-2"
            value={filters.dateAdded}
            onChange={(e) => onFilterChange('dateAdded', e.target.value)}
          >
            <option value="all">Date Added (Any)</option>
            <option value="today">Today</option>
            <option value="this_week">This Week</option>
            <option value="this_month">This Month</option>
          </select>

          <select 
            className="form-select"
            value={filters.category}
            onChange={(e) => onFilterChange('category', e.target.value)}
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
  );
};

export default SortFilterPanel;
