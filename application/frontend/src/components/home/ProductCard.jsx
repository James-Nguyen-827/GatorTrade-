/**
 * Product Card Component
 * 
 * Reusable product display card with the following features:
 * - Product image display
 * - Product information (name, price, category)
 * - Link to detailed product view
 * 
 * The component includes:
 * - Image handling 
 * - Price formatting
 * - Category display
 * - Hover effects
 * - Link to product details
 * 
 * @author Team 3
 * @version 1.0.0
 */

import React from 'react';
import { useCategories } from '../../contexts/CategoriesContext';

function ProductCard({ product }) {


    // IS THIS IDEAL?
    const { categories } = useCategories();
    const category = categories.find(cat => cat.id === product.categoryId);


    return (
        <div className="col-12 mb-3">
            <div className="card shadow-sm">
                <div className="row g-0">
                    {/* Left side - Image */}
                    <div className="col-md-3">
                        <div className="bg-light h-100" style={{ minHeight: '200px' }}>
                            <img 
                                src={product.media[0].url || '/placeholder.png'} 
                                className="w-100 h-100"
                                alt={product.name}
                                style={{ objectFit: 'cover' }}
                            />
                        </div>
                    </div>
                    
                    {/* Middle - Product Info */}
                    <div className="col-md-6 d-flex flex-column justify-content-center p-3">
                        <h5 className="card-title mb-2">{product.name}</h5>
                        <p 
                            className="card-text text-muted mb-2"
                            style={{
                                display: '-webkit-box',
                                WebkitLineClamp: '4',
                                WebkitBoxOrient: 'vertical',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                minHeight: '80px'
                            }}
                        >
                            {product.description}
                        </p>
                        <p className="card-text text-muted mb-0" style={{ fontSize: '0.9rem' }}>
                            Category: {category?.name || ''}
                        </p>
                    </div>

                    {/* Right side - Price and Button */}
                    <div className="col-md-3 d-flex flex-column justify-content-center align-items-center p-3">
                        <h4 className="mb-3">${product.price}</h4>
                        <div className="d-grid w-100 gap-2">
                            <button 
                                className="btn btn-outline-primary"
                                onClick={() => window.location.href = `/product/${product.id}`}
                            >
                                View More
                            </button>

                            <button 
                                className="btn btn-outline-primary"
                                onClick={() => window.location.href = `/product/${product.id}`}
                            >
                                Message Seller
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProductCard; 