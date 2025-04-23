/**
 * User Messages Component
 * 
 * Message management interface with the following features:
 * - Message list display
 * - Message filtering
 * 
 * The component includes:
 * - Message thread display
 * - Unread message indicators
 * - Message timestamps
 * - Sender information
 * - Message preview
 * 
 * @author Team 3
 * @version 1.0.0
 */

import React, { useState } from 'react';
import ViewMessageModal from '../modals/ViewMessageModal';

const UserMessages = () => {
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Mock data - replace with actual data from your backend
  const messages = [
    {
      userName: 'Sarah Chen',
      message: 'Hi! I saw your Yamaha digital piano listing. Is it still available? I\'m interested in purchasing it.',
      productImage: '/images/mocks/postMock.png'
    },
    {
      userName: 'Michael Rodriguez',
      message: 'Hello! I\'m interested in your vintage record player. Could you tell me more about its condition and if you\'re willing to negotiate the price?',
      productImage: '/images/mocks/postMock.png'
    },
    {
      userName: 'Emma Thompson',
      message: 'The smart home security camera you listed - does it come with the mounting bracket? Also, what\'s the range of the motion detection?',
      productImage: '/images/mocks/postMock.png'
    },
    {
      userName: 'David Kim',
      message: 'Hi there! I\'m very interested in your organic coffee subscription. Could you tell me which roasters you work with?',
      productImage: '/images/mocks/postMock.png'
    },
    {
      userName: 'Lisa Patel',
      message: 'Is the portable Bluetooth speaker still available? I\'d like to know if it\'s waterproof and how long the battery lasts on a full charge.',
      productImage: '/images/mocks/postMock.png'
    },
    {
      userName: 'James Wilson',
      message: 'Hello! I\'m interested in the handmade leather wallet. Could you share more photos of the interior? Also, what are the dimensions?',
      productImage: '/images/mocks/postMock.png'
    }
  ];

  const handleMessageClick = (message) => {
    setSelectedMessage(message);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setSelectedMessage(null);
    setShowModal(false);
  };

  const handleSendMessage = (messageText) => {
    handleCloseModal();
  };

  return (
    <>
      <div className="col-8">
        {messages.length === 0 ? (
          <div className="alert alert-info">
            You don't have any messages yet.
          </div>
        ) : (
          <div className="row g-3">
            {messages.map((message, index) => (
              <div key={index} className="card" onClick={() => handleMessageClick(message)}>
                <div className="card-body">
                  <div className="row">
                    <div className="col-10">
                      <h5 className="card-title">{message.userName}</h5>
                      <p className="card-text text-muted">{message.message}</p>
                    </div>
                    <div className="col-2 text-center">
                      <img 
                        src={message.productImage} 
                        className="img-fluid"
                        style={{ 
                          width: '60px',
                          height: '60px',
                          objectFit: 'cover'
                        }} 
                        alt="Product"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showModal && selectedMessage && (
        <ViewMessageModal
          message={selectedMessage}
          onClose={handleCloseModal}
        />
      )}
    </>
  );
};

export default UserMessages; 