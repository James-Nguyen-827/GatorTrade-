import React from 'react';

const EmptyState = ({ searchQuery }) => {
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

export default EmptyState;