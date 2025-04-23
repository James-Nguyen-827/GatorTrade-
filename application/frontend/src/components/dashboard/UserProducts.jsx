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

import React, { useState } from 'react';
import DeleteProductModal from '../modals/DeleteProductModal';

const UserProducts = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // Mock data. TODO: replace with actual data
  const products = [
    {
      id: 1,
      name: 'Vintage Record Player',
      description: 'Classic turntable from the 70s, fully restored with modern components. Perfect for vinyl enthusiasts.',
      price: 299.99,
      image: '/images/mocks/postMock.png'
    },
    {
      id: 2,
      name: 'Smart Home Security Camera',
      description: '1080p HD camera with night vision, motion detection, and two-way audio. Compatible with Alexa and Google Home.',
      price: 79.99,
      image: '/images/mocks/postMock.png'
    },
    {
      id: 3,
      name: 'Organic Coffee Subscription',
      description: 'Monthly delivery of freshly roasted, single-origin coffee beans. Includes brewing tips and tasting notes.',
      price: 24.99,
      image: '/images/mocks/postMock.png'
    },
    {
      id: 4,
      name: 'Portable Bluetooth Speaker',
      description: 'Waterproof speaker with 360° sound, 12-hour battery life, and built-in microphone for hands-free calls.',
      price: 89.99,
      image: '/images/mocks/postMock.png'
    },
    {
      id: 5,
      name: 'Handmade Leather Wallet',
      description: 'Genuine leather wallet handcrafted in Italy. Features RFID protection and multiple card slots.',
      price: 59.99,
      image: '/images/mocks/postMock.png'
    }
  ];

  const handleDeleteClick = (product) => {
    setSelectedProduct(product);
    setShowDeleteModal(true);
  };

  const handleCloseModal = () => {
    setSelectedProduct(null);
    setShowDeleteModal(false);
  };

  const handleConfirmDelete = (productId) => {
    console.log('Deleting product:', productId);
    // TODO: Implement actual deletion logic. Do we want to show another modal to confirm the deletion?
    handleCloseModal();
  };

  return (
    <div className="col-8">
      {products.length === 0 ? (
        <div className="alert alert-info">
          You haven't posted any products yet.
        </div>
      ) : (
        <div className="row g-3">
          {products.map((product) => (
            <div key={product.id} className="col-12">
              <div className="card">
                <div className="card-body py-3">
                  <div className="row align-items-center">
                    <div className="col-2 text-center">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="img-fluid"
                        style={{ 
                          width: '60px',
                          height: '60px',
                          objectFit: 'cover'
                        }} 
                      />
                    </div>

                    <div className="col-8">
                      <h5 className="card-title mb-1">{product.name}</h5>
                      <p className="card-text text-muted mb-1">{product.description}</p>
                      <p className="card-text mb-0"><strong>${product.price}</strong></p>
                    </div>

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

      {showDeleteModal && selectedProduct && (
        <DeleteProductModal
          product={selectedProduct}
          onClose={handleCloseModal}
          onConfirm={handleConfirmDelete}
        />
      )}
    </div>
  );
};

export default UserProducts; 