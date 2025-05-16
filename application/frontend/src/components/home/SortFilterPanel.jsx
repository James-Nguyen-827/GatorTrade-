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

const SortFilterPanel = ({ sortBy, onSortChange }) => {
  return (
    <div className="">
      <div className=" p-3 rounded">
        <select 
          className="form-select mb-4"
          value={sortBy}
          onChange={onSortChange}
        >
          <option value="latest">Latest</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
      </div>
    </div>
  );
};

export default SortFilterPanel;
