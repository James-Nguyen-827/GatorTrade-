/**
 * User Messages Component
 * 
 * Message management interface with the following features:
 * - Message list display from API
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

import React, { useState, useEffect } from 'react';
import ViewMessageModal from '../modals/ViewMessageModal';
import apiClient from '../../utils/apiClient';
import { useAuth } from '../../contexts/AuthContext';

const UserMessages = () => {
  // State management for messages and UI controls
  const [selectedMessage, setSelectedMessage] = useState(null);  // Tracks message selected for viewing
  const [showModal, setShowModal] = useState(false);            // Controls message modal visibility
  const [messages, setMessages] = useState([]);                 // Stores user's messages
  const [loading, setLoading] = useState(true);                // Tracks data loading state
  const [error, setError] = useState(null);                    // Stores error messages
  const { user } = useAuth();                                  // Current authenticated user

  // Effect hook to load messages when component mounts
  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const response = await apiClient.get(`/api/messages/user/${user.id}`);
        setMessages(response.data);
        setError(null);
      } catch (err) {
        console.error('Error fetching messages:', err);
        setError('Failed to load messages. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();
  }, []);

  // Handlers for message modal interactions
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

  // Loading state display
  if (loading) {
    return (
      <div className="col-8">
        <div className="alert alert-info">
          Loading messages...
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


  console.log(messages);

  return (
    <>
      <div className="col-8">
        {/* Display message when no messages exist */}
        {messages.length === 0 ? (
          <div className="alert alert-info">
            You don't have any messages yet.
          </div>
        ) : (
          /* Message list layout */
          <div className="row g-3">
            {messages.map((message) => (
              <div key={message.id} className="card" onClick={() => handleMessageClick(message)}>
                <div className="card-body">
                  <div className="row">
                    {/* Message content and sender info */}
                    <div className="col-10">
                      <h5 className="card-title">User {message.senderId}</h5>
                      <p className="card-text text-muted">{message.messageContent}</p>
                    </div>
                    {/* Message thumbnail */}
                    <div className="col-2 text-center">
                      <img 
                        src="/images/mocks/postMock.png"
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

      {/* Message view modal */}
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