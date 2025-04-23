import React from 'react';

const TextField = ({ id, name, label, placeholder, register, errors }) => {
  const hasError = errors && errors[name];
  const errorMessage = hasError ? errors[name].message : null;

  return (
    <div className="mb-4">
      <label 
        htmlFor={id} 
        className={`form-label ${hasError ? 'text-danger fw-bold' : ''}`}
      >
        {label}
      </label>
      
      <input
        id={id}
        type="text"
        className={`form-control ${hasError ? 'is-invalid border-danger' : ''}`}
        placeholder={placeholder}
        {...register(name)}
      />
      
      {hasError && (
        <div className="invalid-feedback d-block text-danger fw-bold">
          {errorMessage}
        </div>
      )}
    </div>
  );
};

export default TextField; 