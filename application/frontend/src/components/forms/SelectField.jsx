import React from 'react';
import BaseField from './BaseField';

/**
 * Select dropdown field component with error handling and validation styling.
 * Built on top of BaseField for consistent form field behavior.
 * 
 * @component
 * @param {Object} props
 * @param {string} props.id - HTML id attribute
 * @param {string} props.name - Field name for form handling
 * @param {string} props.label - Label text
 * @param {Array<{id: string|number, name: string}>} props.options - Array of options for the dropdown
 * @param {string} [props.placeholder] - Custom placeholder text (defaults to "Select a [fieldname]")
 * @param {Function} props.register - react-hook-form register function
 * @param {Object} props.errors - Form errors object from react-hook-form
 * 
 */
const SelectField = ({ id, name, label, options, placeholder, register, errors }) => {
  const fieldName = name.replace('product', '').toLowerCase();
  
  return (
    <BaseField id={id} name={name} label={label} errors={errors}>
      <select
        id={id}
        className={`form-select ${errors?.[name] ? 'is-invalid border-danger' : ''}`}
        {...register(name)}
      >
        <option value="">{placeholder || `Select a ${fieldName}`}</option>
        {options.map(option => (
          <option key={option.id} value={option.id}>
            {option.name}
          </option>
        ))}
      </select>
    </BaseField>
  );
};

export default SelectField; 