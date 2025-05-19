import React from 'react';

const SearchResultsInfo = ({ count, totalCount, searchQuery }) => {
    if (!searchQuery) return null;

    return (
        <p className="fw-semibold fs-6">
            Showing {count} {count === 1 ? 'result' : 'results'} for "{searchQuery}"
        </p>
    );
};

export default SearchResultsInfo; 