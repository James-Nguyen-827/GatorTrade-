import { useState } from 'react';

/**
 * MediaGallery Component
 * Displays product media items with photos section first, followed by videos section.
 * 
 * @param {Object[]} media - Array of media objects containing type ('Photo'|'Video'), url, title, and id
 * @param {string} productName - Name of the product, used for generating accessible alt text
 * @returns {JSX.Element} Media gallery with separate photos and videos sections
 */
function MediaGallery({ media, productName }) {
  // Track the currently selected media item for the lightbox
  const [selectedMedia, setSelectedMedia] = useState(null);
  // Control the visibility of the lightbox modal
  const [showLightbox, setShowLightbox] = useState(false);

  // Filter media by type
  const photos = media ? media.filter(item => item.type === "Photo") : [];
  const videos = media ? media.filter(item => item.type === "Video") : [];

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


  const renderPhotos = () => {
    return photos.map((photo, index) => (
      <div key={photo.id || `photo-${index}`} className="col-md-4 mb-4" >
        <div className="rounded-1 d-flex align-items-center justify-content-center" style={{ height: '250px' }}>
          <img
            src={photo.url}
            className="w-100 h-100 rounded-1"
            alt={photo.title || `${productName} - Photo ${index + 1}`}
            onClick={() => handleMediaClick(photo)}
            style={{ cursor: 'pointer', objectFit: 'cover' }}
          />
        </div>
      </div>
    ))
  }

  const renderVideos = () => {
    return videos.map((video, index) => (
      <div key={video.id || `video-${index}`} className="col-md-4 mb-4" >
        <div className="rounded-1 d-flex align-items-center justify-content-center" style={{ height: '250px' }}>
          <video
            src={video.url}
            className="rounded-1 w-100 h-100"
            controls
            playsinline
            preload="metadata"
            title={video.title || `${productName} - Video ${index + 1}`}
            onClick={() => handleMediaClick(video)}
            style={{
              cursor: 'pointer',
              transform: 'rotate(0deg)',
              objectFit: 'contain'
            }}
          />
        </div>
      </div>
    ))
  }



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
          style={{ ...commonStyle, transform: 'rotate(0deg)', width: 'auto', maxWidth: '100%' }}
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
        <div>
          <div className="row">
          {renderPhotos()}
          {renderVideos()}
          </div>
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