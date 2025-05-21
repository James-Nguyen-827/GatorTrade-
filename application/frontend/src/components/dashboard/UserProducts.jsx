/**
 * User Products Component
 * 
 * Product management interface with the following features:
 * - User's product listings display
 * - Product management
 * 
 * @author Team 3
 * @version 1.0.0
 */

import React, { useState, useEffect } from 'react';
import DeleteProductModal from '../modals/DeleteProductModal';
import apiClient from '../../utils/apiClient';
import { useAuth } from '../../contexts/AuthContext';

const UserProducts = () => {
  // State management for products and UI controls
  const [selectedProduct, setSelectedProduct] = useState(null);  // Tracks product selected for deletion
  const [showDeleteModal, setShowDeleteModal] = useState(false); // Controls delete modal visibility
  const [products, setProducts] = useState([]);                  // Stores user's products
  const [loading, setLoading] = useState(true);                 // Tracks data loading state
  const [error, setError] = useState(null);                     // Stores error messages
  const { user } = useAuth();                                   // Current authenticated user

  // Fetches user's products from the API
  const fetchProducts = async () => {
    try {
      const response = await apiClient.get(`/api/products/user/${user.id}`);
      setProducts(response.data.data);
      setError(null);
    } catch (err) {
      console.error('Error fetching products:', err);
      setError('Failed to load products. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  // Effect hook to load products when component mounts or user ID changes
  useEffect(() => {
    fetchProducts();
  }, [user.id]);

  // Handlers for delete modal interactions
  const handleDeleteClick = (product) => {
    setSelectedProduct(product);
    setShowDeleteModal(true);
  };

  const handleCloseModal = () => {
    setSelectedProduct(null);
    setShowDeleteModal(false);
  };

  const handleConfirmDelete = async (productId) => {
    try {
      await apiClient.delete(`/api/products/${productId}`);
      // Refresh the products list after successful deletion
      fetchProducts();
      handleCloseModal();
    } catch (err) {
      console.error('Error deleting product:', err);
      setError('Failed to delete product. Please try again later.');
    }
  };

  // Loading state display
  if (loading) {
    return (
      <div className="col-8">
        <div className="alert alert-info">
          Loading products...
        </div>
      </div>
    );
  }

  // Error state display
  if (error) {
    return (
      <div className="col-8">
        <div className="alert alert-danger">
          {error}
        </div>
      </div>
    );
  }

  console.log(products[0]);

  return (
    <div className="col-8">
      {/* Display message when no products exist */}
      {products.length === 0 ? (
        <div className="alert alert-info">
          You haven't posted any products yet.
        </div>
      ) : (
        /* Product grid layout */
        <div className="row g-3">
          {products.map((product) => (
            <div key={product.id} className="col-12">
              <div className="card">
                <div className="card-body py-3">
                  <div className="row align-items-center">
                    {/* Product image column */}
                    <div className="col-2 text-center">
                      <img 
                        src={product.media?.[0]?.url || '/images/mocks/postMock.png'} 
                        alt={product.name} 
                        className="img-fluid"
                      />
                    </div>

                    {/* Product details column */}
                    <div className="col-8">

                    <span className={`badge mb-2 ${
                          product.status === 'Approved' ? 'bg-success' :
                          product.status === 'Rejected' ? 'bg-danger' :
                          'bg-warning'
                        }`}>
                          {product.status || 'Pending'}
                        </span>
                        
                      <h5 className="card-title mb-1">{product.name}</h5>
                      <p className="card-text text-muted mb-1">{product.description}</p>
                      <p className="card-text mb-0"><strong>${product.price}</strong></p>
                    </div>

                    {/* Action buttons column */}
                    <div className="col-2 text-center">
                      <button 
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDeleteClick(product)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Delete confirmation modal */}
      {selectedProduct && (
        <DeleteProductModal
          show={showDeleteModal}
          product={selectedProduct}
          onClose={handleCloseModal}
          onConfirm={handleConfirmDelete}
        />
      )}
    </div>
  );
};

export default UserProducts; 