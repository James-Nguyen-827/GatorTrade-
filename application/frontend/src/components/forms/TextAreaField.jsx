import React, { useState } from 'react';
import BaseField from './BaseField';

/**
 * Textarea input field component with error handling and validation styling.
 * Built on top of BaseField for consistent form field behavior.
 * 
 * @component
 * @param {Object} props
 * @param {string} props.id - HTML id attribute
 * @param {string} props.name - Field name for form handling
 * @param {string} props.label - Label text
 * @param {string} [props.placeholder] - Placeholder text
 * @param {number} [props.rows=3] - Number of visible text rows
 * @param {number} [props.maxLength] - Maximum number of characters allowed
 * @param {Function} props.register - react-hook-form register function
 * @param {Object} props.errors - Form errors object from react-hook-form
 * 
 */
const TextAreaField = ({ 
  id, 
  name, 
  label, 
  placeholder, 
  rows = 3, 
  maxLength,
  register, 
  errors 
}) => {
  const [charCount, setCharCount] = useState(0);

  const handleChange = (e) => {
    setCharCount(e.target.value.length);
  };

  return (
    <BaseField id={id} name={name} label={label} errors={errors}>
      <textarea
        id={id}
        className={`form-control ${errors?.[name] ? 'is-invalid border-danger' : ''}`}
        placeholder={placeholder}
        rows={rows}
        maxLength={maxLength}
        onChange={handleChange}
        {...register(name)}
      />
      {maxLength && (
        <div className="text-muted mt-1 small">
          {charCount} / {maxLength} characters
        </div>
      )}
    </BaseField>
  );
};

export default TextAreaField; 