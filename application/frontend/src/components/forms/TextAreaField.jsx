import React from 'react';

const TextAreaField = ({ id, name, label, placeholder, rows = 3, register, errors }) => {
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
      
      <textarea
        id={id}
        className={`form-control ${hasError ? 'is-invalid border-danger' : ''}`}
        placeholder={placeholder}
        rows={rows}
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

export default TextAreaField; 