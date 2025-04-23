/**
 * Compose Message Modal Component
 * 
 * Modal dialog for composing and sending new messages to product sellers with the following features:
 * - Message composition interface
 * - Character limit enforcement (255 chars)
 * - Message preview after sending
 * 
 * @author Team 3
 * @version 1.0.0
 */

import React, { useState } from 'react';

const ComposeMessageModal = ({ onClose, onSendMessage }) => {
  const [messageText, setMessageText] = useState('');
  const [messageSent, setMessageSent] = useState(false);
  const placeholder = 'Send a message e.g. "Hey, I really liked your [product] and would like to buy it!". Also include how to where to meet and how to contact.';

  const handleSend = () => {
    onSendMessage(messageText);
    setMessageSent(true);
  };

  return (
    <>
      <div className="modal fade show d-block" tabIndex="-1" aria-labelledby="messageModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="messageModalLabel">New Message</h5>
              <button type="button" className="btn-close" onClick={onClose} aria-label="Close"></button>
            </div>
            
            <div className="modal-body">
              {messageSent && (
                <>
                  <div className="mb-3">
                    <h6 className='text-end'>You</h6>
                  </div>
                  
                  <div className="d-flex justify-content-end">
                    <div className="bg-light rounded p-3 mb-4">
                      {messageText}
                    </div>
                  </div>
                </>
              )}
              
              <textarea
                className="form-control mb-4"
                placeholder={placeholder}
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                rows={4}
                disabled={messageSent}
                maxLength={255}
              />
            </div>
            
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={onClose}>
                Close
              </button>
              <button 
                className="btn btn-primary" 
                onClick={handleSend}
                disabled={!messageText.trim() || messageSent}
              >
                {messageSent ? 'Sent' : 'Send'}
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <div className="modal-backdrop fade show"></div>
    </>
  );
};

export default ComposeMessageModal; 