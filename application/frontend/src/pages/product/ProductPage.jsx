/**
 * Product Page Component
 * 
 * Detailed product view page with the following features:
 * - Product information display (name, description, price)
 * - Image gallery with fallback handling
 * - Category information display
 * - Message seller functionality
 * - Loading and error states
 * 
 * The component includes:
 * - Responsive image gallery
 * - Product details section
 * - Message modal integration
 * - Error handling for failed image loads
 * - Loading skeleton UI
 * 
 * @author Team 3
 * @version 1.0.0
 */

import { useEffect, useState } from "react";
import { API_URL } from "../../utils/constants";
import { useParams } from "react-router";

function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [messageText, setMessageText] = useState("");
  const [messageSent, setMessageSent] = useState(false);

  useEffect(() => {
    // Replace with real fetch logic
    const fetchProduct = async () => {
      try {
        const url = `${API_URL}/api/products/${id}`;
        const response = await fetch(url);
        const data = await response.json();

        console.log(url);
        
        setProduct(data.data);
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleSendMessage = () => {
    console.log('Sending message:', messageText);
    setMessageSent(true);
    // TODO: Implement actual message sending logic
  };

  if (loading) {
    return (
      <div className="container mt-4">
        <div className="row">
          <div className="col-lg-7 col-12">
            <div className="placeholder-glow">
              <div className="placeholder col-12 mb-3" style={{ height: "200px" }}></div>
              <div className="placeholder col-6 mb-3"></div>
              <div className="placeholder col-8 mb-3"></div>
              <div className="placeholder col-4 mb-3"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger">
          Product not found
        </div>
      </div>
    );
  }

  // Extract category name safely
  const categoryName = product.category?.name || 
                      (typeof product.category === 'string' ? product.category : 'Uncategorized');

  return (
    <div className="container mt-4">
      <h1 className="mb-4">{product.name}</h1>

      {/* Product Details */}
      <div className="row">
        <div className="col-lg-7 col-12">

          {/* Image Gallery */}
          <div className="row">
            {product.media && product.media.length > 0 ? (
              product.media.map((media, index) => (
                <div key={index} className="col-md-4 mb-3">
                  <img 
                    src={media.url} 
                    className="w-100 h-100"
                    alt={`${product.name} - Image ${index + 1}`}
                    style={{ 
                      height: "200px", 
                      objectFit: "cover",
                      border: "1px solid #dee2e6", 
                      borderRadius: "4px" 
                    }}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = '/placeholder.png';
                    }}
                  />
                </div>
              ))
            ) : (
              <div className="col-12 mb-3">
                <div className="bg-light d-flex align-items-center justify-content-center" 
                     style={{ height: "200px", border: "1px solid #dee2e6", borderRadius: "4px" }}>
                  <span className="text-muted">No images available</span>
                </div>
              </div>
            )}
          </div>

          {/* Product Description */}
          <div className="row pb-4">
            <div className="col-12 py-3">
              <h4 className="fw-bold">Product description:</h4>
              <p className="fs-5">
                {product.description}
              </p>
            </div>

            <div className="col-md-6">
              <h4 className="fw-bold">Product Price:</h4>
              <p className="fs-5">
                ${product.price}
              </p>
            </div>

            <div className="col-md-6">
              <h4 className="fw-bold">Product Category:</h4>
              <p className="fs-5">
                {categoryName}
              </p>
            </div>
          </div>

          {/* Inline message field (text area + send button) */}
          <div className="mt-4">
            <h5>Send a message to the seller:</h5>
            {messageSent ? (
              <div className="alert alert-success">Message sent!</div>
            ) : (
              <>
                <textarea
                  className="form-control mb-2"
                  placeholder="Type your message here..."
                  value={messageText}
                  onChange={e => setMessageText(e.target.value)}
                  rows={4}
                  maxLength={255}
                />
                <button
                  className="btn btn-primary"
                  onClick={handleSendMessage}
                  disabled={!messageText.trim()}
                >
                  Send
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductPage;
