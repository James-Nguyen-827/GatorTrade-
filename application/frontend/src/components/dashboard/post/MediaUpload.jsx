/**
 * Media Upload Component
 * 
 * Reusable media upload interface with the following features:
 * - Image and video file upload support
 * - File preview functionality
 * - Multiple file upload handling
 * 
 *  
 * The component includes:
 * - Preview generation for uploaded files
 * - File type validation
 * - Maximum file limit enforcement
 * - Responsive preview grid
 * - Clean up of object URLs
 * 
 * @author Team 3
 * @version 1.0.0
 */

import React, { useState } from 'react';

/**
 * Media Upload Component Props
 * 
 * @param {Object} props
 * @param {string} props.type - Type of media to upload ('image' or 'video')
 * @param {string} props.fieldName - Name of the form field for React Hook Form
 * @param {Function} props.setValue - React Hook Form setValue function
 * @param {Array} props.values - Current field values array
 * @param {number} props.maxFiles - Maximum number of files allowed to upload
 * @returns {JSX.Element} Media upload interface with preview functionality
 */
const MediaUpload = ({ type, fieldName, setValue, values, maxFiles }) => {
  const [previews, setPreviews] = useState([]);

  const handleUpload = (e) => {
    const files = Array.from(e.target.files);
    
    // Create preview URLs for the files
    const newPreviews = files.map(file => URL.createObjectURL(file));
    
    setPreviews(prevPreviews => [...prevPreviews, ...newPreviews]);
    
    // Update React Hook Form values
    setValue(fieldName, [...values, ...files], { shouldValidate: true });
  };

  const removeFile = (index) => {
    // Remove the file from state and revoke the object URL
    URL.revokeObjectURL(previews[index]);
    
    setPreviews(prevPreviews => 
      prevPreviews.filter((_, i) => i !== index)
    );
    
    // Update React Hook Form values
    setValue(
      fieldName, 
      values.filter((_, i) => i !== index),
      { shouldValidate: true }
    );
  };

  const acceptType = type === 'image' ? 'image/*' : 'video/*';
  const isImage = type === 'image';

  return (
    <div className="d-flex flex-wrap gap-2 mb-2">
      {previews.map((preview, index) => (
        <div key={`${type}-preview-${index}`} className="position-relative">
          {isImage ? (
            <img 
              src={preview} 
              alt={`${type} ${index + 1}`} 
              className="border rounded" 
              style={{width: '100px', height: '100px', objectFit: 'cover'}}
            />
          ) : (
            <video 
              src={preview} 
              className="border rounded" 
              style={{width: '100px', height: '100px', objectFit: 'cover'}}
              controls
            />
          )}
          <button 
            type="button" 
            className="btn btn-sm btn-danger position-absolute top-0 end-0"
            onClick={() => removeFile(index)}
            style={{padding: '2px 6px'}}
          >
            ×
          </button>
        </div>
      ))}
      
      {previews.length < maxFiles && (
        <div className="border rounded p-2" style={{width: '100px', height: '100px'}}>
          <label className="d-flex justify-content-center align-items-center h-100 cursor-pointer">
            <input
              type="file"
              accept={acceptType}
              className="d-none"
              onChange={handleUpload}
              multiple
            />
            <span className="fs-2">+</span>
          </label>
        </div>
      )}
    </div>
  );
};

export default MediaUpload; 