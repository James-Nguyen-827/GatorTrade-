import React from 'react';

const SearchResultsInfo = ({ count, totalCount, searchQuery }) => {
    if (!searchQuery) return null;

    return (
        <h6 className="text-muted mb-0">
            Showing {count} {count === 1 ? 'result' : 'results'}
            {' '}out of {totalCount} for "{searchQuery}"
        </h6>
    );
};

export default SearchResultsInfo; 