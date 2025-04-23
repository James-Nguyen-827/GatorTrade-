import React from 'react';

const SelectField = ({ id, name, label, options, placeholder, register, errors }) => {
  const hasError = errors && errors[name];
  const errorMessage = hasError ? errors[name].message : null;
  const fieldName = name.replace('product', '').toLowerCase();

  return (
    <div className="mb-4">
      <label 
        htmlFor={id} 
        className={`form-label ${hasError ? 'text-danger fw-bold' : ''}`}
      >
        {label}
      </label>
      
      <select
        id={id}
        className={`form-select ${hasError ? 'is-invalid border-danger' : ''}`}
        {...register(name)}
      >
        <option value="">{placeholder || `Select a ${fieldName}`}</option>
        {options.map(option => (
          <option key={option.id} value={option.id}>
            {option.name}
          </option>
        ))}
      </select>
      
      {hasError && (
        <div className="invalid-feedback d-block text-danger fw-bold">
          {errorMessage}
        </div>
      )}
    </div>
  );
};

export default SelectField; 