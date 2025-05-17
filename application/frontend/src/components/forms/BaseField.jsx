import React from 'react';

/**
 * Base form field component that provides consistent styling and error handling
 * for all form fields. Handles label rendering, error messages, and required indicators.
 * 
 * @component
 * @param {Object} props
 * @param {string} props.id - HTML id attribute for the field
 * @param {string} props.name - Field name for form handling
 * @param {string} [props.label] - Label text for the field
 * @param {Object} props.errors - Form errors object from react-hook-form
 * @param {boolean} [props.required=true] - Whether to show required indicator
 * @param {React.ReactNode} props.children - Input element to render
 * @param {string} [props.className="mb-4"] - Additional CSS classes for the container
 * 
 * @example
 * ```jsx
 * <BaseField id="name" name="name" label="Full Name" errors={errors}>
 *   <input type="text" {...register("name")} />
 * </BaseField>
 * ```
 */
const BaseField = ({ 
  id, 
  name, 
  label, 
  errors, 
  required = true,
  children,
  className = "mb-4"
}) => {
  const hasError = errors && errors[name];
  const errorMessage = hasError ? errors[name].message : null;

  return (
    <div className={className}>
      {label && (
        <label 
          htmlFor={id} 
          className={`form-label ${hasError ? 'text-danger fw-bold' : ''}`}
        >
          {label}
          {required && <strong className='text-danger ps-1'>*</strong>}
        </label>
      )}
      
      {children}
      
      {hasError && (
        <div className="invalid-feedback d-block text-danger fw-bold">
          {errorMessage}
        </div>
      )}
    </div>
  );
};

export default BaseField; 