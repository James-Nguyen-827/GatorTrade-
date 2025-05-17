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
import { useParams, useNavigate } from "react-router";
import ImageGallery from "../../components/product/ImageGallery";
import MessageSeller from "../../components/product/MessageSeller";
import LoadingSkeleton from "../../components/product/LoadingSkeleton";
import apiClient from "../../utils/apiClient";

function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const {data} = await apiClient.get(`/api/products/${id}`);

        setProduct(data.data);

      } catch (error) {
        console.error("Error fetching product:", error);
        setError("Failed to load product. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return <LoadingSkeleton />;
  }

  if (error) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mt-4">
        <div className="alert alert-warning" role="alert">
          Product not found
          <button 
            className="btn btn-link"
            onClick={() => navigate('/products')}
          >
            Return to products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      {/* Main product layout grid */}
      <div className="row g-4">
        {/* Left column - Product details */}
        <div className="col-lg-8 col-12">
          {/* Product title */}
          <h1 className="mb-4 display-5 fw-semibold">{product.name}</h1>

          {/* Main product image gallery */}
          <ImageGallery
            images={product.media} 
            productName={product.name}
          />

          {/* Product information section */}
          <div className="row mt-4">
            {/* Description - Full width */}
            <div className="col-12 mb-4">
              <h3 className="fw-bold mb-2">Product description:</h3>
              <p className="fs-5 text-secondary lh-base">
                {product.description}
              </p>
            </div>

            {/* Category - Half width */}
            <div className="col-md-6 mb-4">
              <h3 className="fw-bold mb-2">Product Category:</h3>
              <p className="fs-5 text-secondary">
                {product.category.name}
              </p>
            </div>

            {/* Price - Half width */}
            <div className="col-md-6 mb-4">
              <h3 className="fw-bold mb-2">Product Price:</h3>
              <p className="fs-5 text-secondary">
                ${product.price}
              </p>
            </div>
          </div>
        </div>

        {/* Right column - Message form */}
        <div className="col-lg-4">
          {/* Message seller card */}
          <div className="bg-light rounded-3 p-4">
            <MessageSeller productId={product.id} sellerId={product.userId} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductPage;
