import React, { useState } from 'react';

const MessageModal = ({ message, onClose, onSendMessage }) => {
  const [messageText, setMessageText] = useState('');

  const handleSend = () => {
    onSendMessage(messageText);
    setMessageText('');
  };

  return (
    <>
      <div className="modal fade show d-block" tabIndex="-1" aria-labelledby="messageModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="messageModalLabel">Message</h5>
              <button type="button" className="btn-close" onClick={onClose} aria-label="Close"></button>
            </div>
            
            <div className="modal-body">
              <div className="mb-3">
                <h6 className='text-end'>Bianca</h6>
              </div>
              
              <div className="d-flex justify-content-end">
                <div className="bg-light rounded p-3 mb-4">
                  {message.message}
                </div>
              </div>
              
              <textarea
                className="form-control mb-4"
                placeholder='Send a message e.g. "Hey, I really liked your [yamaha digital piano] and would like to buy it!". Also include how to where to meet and how to contact.'
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                rows={4}
              />
            </div>
            
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={onClose}>
                Cancel
              </button>
              <button 
                className="btn btn-primary" 
                onClick={handleSend}
                disabled={!messageText.trim()}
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

export default MessageModal; 