import { useState } from 'react';

// Component to display a grid of product images
function ImageGallery({ images, productName }) {
  return (
    <div className="row">
      {images && images.length > 0 ? (
        // Map through available images and display them in a grid
        images.map((media, index) => (
          <div key={index} className="col-md-4 py-3">
            <img 
              src={media.url} 
              className="w-100 h-100 rounded-1"
              alt={`${productName} - Image ${index + 1}`}
            />
          </div>
        ))
      ) : (
        // Fallback display when no images are available
        <div className="col-12 mb-3">
          <div className="bg-light d-flex align-items-center justify-content-center" 
               style={{ height: "200px", border: "1px solid #dee2e6", borderRadius: "4px" }}>
            <span className="text-muted">No images available</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default ImageGallery; 