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
import apiClient from '../../utils/apiClient';
import { useAuth } from '../../contexts/AuthContext';

const UserMessages = () => {
  // State management for messages and UI controls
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

  const handleCloseModal = () => {
    setSelectedMessage(null);
    setShowModal(false);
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

  console.log(messages[0])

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
              <div key={message.id} className="card">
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
                        src={message.Product.Media[0].url}
                        className="img-fluid"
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

    </>
  );
};

export default UserMessages; 