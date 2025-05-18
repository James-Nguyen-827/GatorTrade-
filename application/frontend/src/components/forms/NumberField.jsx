import React from 'react';
import BaseField from './BaseField';

/**
 * Number input field component with optional prefix and validation styling.
 * Built on top of BaseField for consistent form field behavior.
 * 
 * @component
 * @param {Object} props
 * @param {string} props.id - HTML id attribute
 * @param {string} props.name - Field name for form handling
 * @param {string} props.label - Label text
 * @param {string} [props.placeholder] - Placeholder text
 * @param {string} [props.prefix] - Optional prefix to display before the input (e.g., "$")
 * @param {number} [props.min=0] - Minimum allowed value
 * @param {Function} props.register - react-hook-form register function
 * @param {Object} props.errors - Form errors object from react-hook-form
 * 
 */
const NumberField = ({ id, name, label, placeholder, prefix, min = 0, register, errors }) => {
  const input = (
    <input
      id={id}
      type="number"
      step="0.01"
      min={min}
      className={`form-control ${errors?.[name] ? 'is-invalid border-danger' : ''}`}
      placeholder={placeholder}
      {...register(name)}
    />
  );

  return (
    <BaseField id={id} name={name} label={label} errors={errors}>
      {prefix ? (
        <div className="input-group">
          <span className={`input-group-text ${errors?.[name] ? 'bg-danger text-white' : ''}`}>
            {prefix}
          </span>
          {input}
        </div>
      ) : (
        input
      )}
    </BaseField>
  );
};

export default NumberField; 