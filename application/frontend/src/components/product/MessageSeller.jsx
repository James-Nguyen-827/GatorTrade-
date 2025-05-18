import { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import apiClient from '../../utils/apiClient';
import SuccessModal from '../modals/SuccessModal';

// Component for sending messages to product sellers
function MessageSeller({ productId, sellerId }) {
  // State management for message text and loading state
  const [messageText, setMessageText] = useState("");
  const [sending, setSending] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showAlreadySentModal, setShowAlreadySentModal] = useState(false);
  const { user } = useAuth();
  const MAX_LENGTH = 255; // Maximum characters allowed in message

  // Handler for sending messages to the backend
  const handleSendMessage = async () => {
    if (!messageText.trim() || !user) return;
    
    setSending(true);
    try {
      // Prepare message data for API
      const data = {
        senderId: user.id,
        receiverId: sellerId,
        messageContent: messageText.trim(),
        productId: productId
      }

      // Send message to backend API
      const result = await apiClient.post('/api/messages', data);

      if (result.data.isMessageSentForProduct) {
        setShowAlreadySentModal(true);
        setMessageText(""); // Clear message input
        return;
      }

      setMessageText(""); // Clear message input after successful send
      setShowSuccessModal(true);
    } catch (error) {
      console.error("Error sending message:", error);
      alert("Failed to send message. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div>
      <h5 className="fw-bold mb-3">Send a message to the seller:</h5>
      <p className="text-secondary mb-4">
        When sending a message, please include your availability, your location at SFSU, and any other relevant details to help facilitate the transaction.
      </p>
      {/* Message input textarea with character counter */}
      <div className="form-group mb-4">
        <textarea
          className="form-control border-secondary-subtle"
          placeholder={user ? "Type your message here..." : "Please login to send a message"}
          value={messageText}
          onChange={e => setMessageText(e.target.value)}
          rows={4}
          maxLength={MAX_LENGTH}
          disabled={sending || !user}
        />
        <small className="text-secondary d-block text-end mt-2">
          {messageText.length}/{MAX_LENGTH}
        </small>
      </div>
      
      {/* Send button with loading state */}
      <button
        className="btn btn-primary w-100"
        onClick={handleSendMessage}
        disabled={!messageText.trim() || sending || !user}
      >
        {sending ? (
          <>
            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true" />
            <span>Sending...</span>
          </>
        ) : user ? 'Send Message' : 'Please Login to Send Message'}
      </button>
      
      {/* Success Modal */}
      <SuccessModal 
        show={showSuccessModal}
        action={() => setShowSuccessModal(false)}
        message="Message sent successfully to the seller!"
      />

      {/* Already Sent Modal */}
      <SuccessModal 
        show={showAlreadySentModal}
        action={() => setShowAlreadySentModal(false)}
        message="Message already sent for this product to this user."
      />
    </div>
  );
}

export default MessageSeller; 