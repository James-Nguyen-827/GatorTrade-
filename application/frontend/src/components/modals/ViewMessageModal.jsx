/**
 * View Message Modal Component
 * 
 * Modal dialog for viewing existing messages with the following features:
 * - Message thread display
 * - Sender information
 * - Product context
 * - Disabled message composition interface (for UX consistency)
 * 
 * @author Team 3
 * @version 1.0.0
 */

import React from 'react';

const ViewMessageModal = ({ message, onClose }) => {
  const placeholder = 'Send a message e.g. "Hey, I really liked your [product] and would like to buy it!". Also include how to where to meet and how to contact.';

  return (
    <>
      <div className="modal fade show d-block" tabIndex="-1" aria-labelledby="messageModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="messageModalLabel">Message from {message.userName}</h5>
              <button type="button" className="btn-close" onClick={onClose} aria-label="Close"></button>
            </div>
            
            <div className="modal-body">

                <h6>{message.userName}</h6>

                <div className="bg-light rounded p-3 mb-4">
                    {message.message}
                </div>

                {/* Disabled message composition interface for UX consistency */}
                <textarea
                    className="form-control mb-4"
                    placeholder={placeholder}
                    value=""
                    rows={4}
                    disabled={true}
                    maxLength={255}
                />
            </div>
            
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={onClose}>
                Close
              </button>
              <button 
                className="btn btn-primary" 
                disabled={true}
              >
                Send
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <div className="modal-backdrop fade show"></div>
    </>
  );
};

export default ViewMessageModal; 