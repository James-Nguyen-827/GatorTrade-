import React, { useState } from 'react';

const UserMessages = () => {
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [messageText, setMessageText] = useState('');

  // Mock data - replace with actual data from your backend
  const messages = [
    {
      userName: 'User name',
      message: 'User message about product...',
      productImage: '/path/to/image.jpg'
    },
    {
      userName: 'User name',
      message: 'User message about product...',
      productImage: '/path/to/image.jpg'
    },
    {
      userName: 'User name',
      message: 'User message about product...',
      productImage: '/path/to/image.jpg'
    }
  ];

  const handleMessageClick = (message) => {
    setSelectedMessage(message);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setSelectedMessage(null);
    setShowModal(false);
    setMessageText('');
  };

  const handleSendMessage = () => {
    console.log('Sending message:', messageText);
    handleCloseModal();
  };

  return (
    <>
      <div className="d-flex flex-column gap-3">
        {messages.length === 0 ? (
          <div className="alert alert-info">
            You don't have any messages yet.
          </div>
        ) : (
          messages.map((message, index) => (
            <div key={index} className="card" onClick={() => handleMessageClick(message)}>
              <div className="card-body">
                <h5 className="card-title">{message.userName}</h5>
                <p className="card-text text-muted">{message.message}</p>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Bootstrap Modal */}
      {showModal && selectedMessage && (
        <div className="modal fade show d-block" tabIndex="-1" aria-labelledby="messageModalLabel" aria-hidden="true">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title" id="messageModalLabel">Message</h5>
                <button type="button" className="btn-close" onClick={handleCloseModal} aria-label="Close"></button>
              </div>
              
              <div className="modal-body">
                {/* User name */}
                <div className="mb-3">
                  <h6 className='text-end'>Bianca</h6>
                </div>
                
                {/* Chat message */}
                <div className="d-flex justify-content-end">
                  <div className="bg-light rounded p-3 mb-4">
                    {selectedMessage.message}
                  </div>
                </div>
                
                {/* Message input */}
                <textarea
                  className="form-control mb-4"
                  placeholder='Send a message e.g. "Hey, I really liked your [yamaha digital piano] and would like to buy it!". Also include how to where to meet and how to contact.'
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  rows={4}
                />
              </div>
              
              {/* Action buttons */}
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={handleCloseModal}>
                  Cancel
                </button>
                <button 
                  className="btn btn-primary" 
                  onClick={handleSendMessage}
                  disabled={!messageText.trim()}
                >
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Modal backdrop */}
      {showModal && (
        <div className="modal-backdrop fade show"></div>
      )}
    </>
  );
};

export default UserMessages; 