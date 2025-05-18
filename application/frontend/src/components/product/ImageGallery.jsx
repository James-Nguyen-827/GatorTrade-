import { useState } from 'react';

// Component to display a grid of product media (photos and videos)
function MediaGallery({ media, productName }) {
  const [selectedMedia, setSelectedMedia] = useState(null);
  const [showLightbox, setShowLightbox] = useState(false);

  const handleMediaClick = (item) => {
    setSelectedMedia(item);
    setShowLightbox(true);
  };

  const handleCloseLightbox = () => {
    setSelectedMedia(null);
    setShowLightbox(false);
  };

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
          // Map through available media and display them in a grid
          media.map((item, index) => (
            <div key={item.id || index} className="col-md-4 py-3">
              {renderMediaItem(item, index)}
            </div>
          ))
        ) : null}
      </div>

      {/* Lightbox Modal */}
      {showLightbox && (
        <>
          <div 
            className="modal fade show d-block" 
            tabIndex="-1" 
            role="dialog" 
            aria-hidden="false"
            onClick={handleCloseLightbox}
          >
            <div 
              className="modal-dialog modal-dialog-centered modal-xl"
              onClick={e => e.stopPropagation()} // Prevent closing when clicking the modal content
            >
              <div className="modal-content border-0" style={{ backgroundColor: '#a0a0a0' }}>
                <div className="modal-header border-0 p-2">
                  <button 
                    type="button" 
                    className="btn-close" 
                    onClick={handleCloseLightbox} 
                    aria-label="Close"
                  ></button>
                </div>
                <div className="modal-body d-flex align-items-center justify-content-center p-4">
                  <div className="text-center" style={{ width: '100%', height: '100%' }}>
                    {renderLightboxContent()}
                  </div>
                </div>
              </div>
            </div>
          </div>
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