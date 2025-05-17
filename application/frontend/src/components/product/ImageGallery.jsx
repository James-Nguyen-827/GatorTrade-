import { useState } from 'react';

// Component to display a grid of product media (photos and videos)
function MediaGallery({ media, productName }) {

  console.log(media)

  const renderMediaItem = (item, index) => {
    if (item.type === "Video") {
      return (
        <video 
          src={item.url}
          className="w-100 h-100 rounded-1"
          controls
          preload="metadata"
          title={item.title || `${productName} - Video ${index + 1}`}
        />
      );
    }
    // Handle type "Photo"
    return (
      <img 
        src={item.url} 
        className="w-100 h-100 rounded-1"
        alt={item.title || `${productName} - Photo ${index + 1}`}
      />
    );
  };

  return (
    <div className="row">
      {media && media.length > 0 ? (
        // Map through available media and display them in a grid
        media.map((item, index) => (
          <div key={item.id || index} className="col-md-4 py-3">
            {renderMediaItem(item, index)}
          </div>
        ))
      ) : (
        // Fallback display when no media is available
        <div className="col-12 mb-3">
          <div className="bg-light d-flex align-items-center justify-content-center" 
               style={{ height: "200px", border: "1px solid #dee2e6", borderRadius: "4px" }}>
            <span className="text-muted">Media could not load, please try again later</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default MediaGallery; 