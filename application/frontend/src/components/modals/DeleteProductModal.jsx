/**
 * Delete Product Modal Component
 * 
 * Confirmation dialog for product deletion with the following features:
 * - Product deletion confirmation
 * - Product name display
 * 
 * The component includes:
 * - Confirmation message
 * - Product name display
 * - Action buttons
 * - Error prevention through confirmation
 * 
 * @author Team 3
 * @version 1.0.0
 */

import React from 'react';

const DeleteProductModal = ({ show, product, onClose, onConfirm }) => {

  if (!show) return null;

  return (
    <>
      <div className="modal fade show d-block" tabIndex="-1" aria-labelledby="deleteModalLabel" aria-hidden={show ? "false" : "true"}>
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="deleteModalLabel">Confirm Deletion</h5>
              <button type="button" className="btn-close" onClick={onClose} aria-label="Close"></button>
            </div>
            
            <div className="modal-body">
              <p>Are you sure you want to delete "{product.name}"?</p>
            </div>
            
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={onClose}>
                Cancel
              </button>
              <button 
                className="btn btn-danger" 
                onClick={() => onConfirm(product.id)}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <div className="modal-backdrop fade show"></div>
    </>
  );
};

export default DeleteProductModal; 