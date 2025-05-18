import { useState } from 'react';

/**
 * MediaGallery Component
 * Displays a responsive grid of product media items (photos and videos) with a lightbox feature.
 * Supports both image and video content with a modal preview functionality.
 * 
 * @param {Object[]} media - Array of media objects containing type ('Photo'|'Video'), url, title, and id
 * @param {string} productName - Name of the product, used for generating accessible alt text
 * @returns {JSX.Element} A grid of media items with lightbox functionality
 */
function MediaGallery({ media, productName }) {
  // Track the currently selected media item for the lightbox
  const [selectedMedia, setSelectedMedia] = useState(null);
  // Control the visibility of the lightbox modal
  const [showLightbox, setShowLightbox] = useState(false);

  // Handler for when a media item is clicked
  const handleMediaClick = (item) => {
    setSelectedMedia(item);
    setShowLightbox(true);
  };

  // Handler to close the lightbox modal
  const handleCloseLightbox = () => {
    setSelectedMedia(null);
    setShowLightbox(false);
  };

  // Render either a video or image based on media type
  const renderMediaItem = (item, index) => {
    if (item.type === "Video") {
      return (
        <video 
          src={item.url}
          className="w-100 h-100 rounded-1 cursor-pointer"
          controls
          playsinline
          preload="metadata"
          title={item.title || `${productName} - Video ${index + 1}`}
          onClick={() => handleMediaClick(item)}
          style={{ cursor: 'pointer', transform: 'rotate(0deg)' }}
        />
      );
    }
    // Handle type "Photo"
    return (
      <img 
        src={item.url} 
        className="w-100 h-100 rounded-1"
        alt={item.title || `${productName} - Photo ${index + 1}`}
        onClick={() => handleMediaClick(item)}
        style={{ cursor: 'pointer' }}
      />
    );
  };

  const renderLightboxContent = () => {
    if (!selectedMedia) return null;

    // Common styling for both image and video in lightbox
    const commonStyle = {
      maxHeight: '80vh',
      objectFit: 'contain'
    };

    if (selectedMedia.type === "Video") {
      return (
        <video 
          src={selectedMedia.url}
          className="img-fluid"
          controls
          autoPlay
          playsinline
          style={{...commonStyle, transform: 'rotate(0deg)'}}
          title={selectedMedia.title || `${productName} - Video`}
        />
      );
    }
    return (
      <img 
        src={selectedMedia.url} 
        className="img-fluid"
        style={commonStyle}
        alt={selectedMedia.title || `${productName} - Photo`}
      />
    );
  };

  return (
    <>
      <div className="row">
        {media && media.length > 0 ? (
          // Display media items in a responsive grid layout
          media.map((item, index) => (
            <div key={item.id || index} className="col-md-4 py-3">
              {renderMediaItem(item, index)}
            </div>
          ))
        ) : null}
      </div>

      {/* Bootstrap Modal Lightbox */}
      {showLightbox && (
        <>
          {/* Modal container with backdrop click handler */}
          <div 
            className="modal fade show d-block" 
            tabIndex="-1" 
            role="dialog" 
            aria-hidden="false"
            onClick={handleCloseLightbox}
          >
            <div className="modal-dialog modal-dialog-centered modal-xl">
              <div className="modal-content border-0" style={{ backgroundColor: '#a0a0a0' }}>
                {/* Modal header with close button */}
                <div className="modal-header border-0 p-2">
                  <button 
                    type="button" 
                    className="btn-close" 
                    onClick={handleCloseLightbox} 
                    aria-label="Close"
                  ></button>
                </div>
                {/* Modal body - centers the media content */}
                <div className="modal-body d-flex align-items-center justify-content-center p-4">
                  <div className="text-center" style={{ width: '100%', height: '100%' }}>
                    {renderLightboxContent()}
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Semi-transparent backdrop */}
          <div 
            className="modal-backdrop fade show"
            onClick={handleCloseLightbox}
          ></div>
        </>
      )}
    </>
  );
}

export default MediaGallery; 