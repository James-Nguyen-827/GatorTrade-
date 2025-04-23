import React from 'react';

const NumberField = ({ id, name, label, placeholder, prefix, min = 0, register, errors }) => {
  const hasError = errors && errors[name];
  const errorMessage = hasError ? errors[name].message : null;

  const input = (
    <input
      id={id}
      type="number"
      className={`form-control ${hasError ? 'is-invalid border-danger' : ''}`}
      placeholder={placeholder}
      min={min}
      {...register(name)}
    />
  );

  return (
    <div className="mb-4">
      <label 
        htmlFor={id} 
        className={`form-label ${hasError ? 'text-danger fw-bold' : ''}`}
      >
        {label}
      </label>
      
      {prefix ? (
        <div className="input-group">
          <span className={`input-group-text ${hasError ? 'bg-danger text-white' : ''}`}>
            {prefix}
          </span>
          {input}
        </div>
      ) : (
        input
      )}
      
      {hasError && (
        <div className="invalid-feedback d-block text-danger fw-bold">
          {errorMessage}
        </div>
      )}
    </div>
  );
};

export default NumberField; 