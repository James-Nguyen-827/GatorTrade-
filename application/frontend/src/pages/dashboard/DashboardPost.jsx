/**
 * Dashboard Post Component
 * 
 * Product creation form with the following features:
 * - Comprehensive form validation using Yup
 * - Media upload support for images and videos
 * - Category selection
 * - Real-time validation feedback
 * - Form state management using react-hook-form
 * 
 * The component includes:
 * - Product details (name, description, price)
 * - Category selection
 * - Media upload with preview
 * - Validation error handling
 * - Submission state management
 * 
 * @author Team 3
 * @version 1.0.0
 */

import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

import MediaUpload from '../../components/dashboard/post/MediaUpload';
import ProductFormFields from '../../components/dashboard/post/ProductFormFields';
import { useCategories } from '../../contexts/CategoriesContext';

// Validation schema using Yup
const validationSchema = yup.object().shape({
  productName: yup.string()
    .required('Product name is required')
    .max(255, 'Product name cannot exceed 255 characters'),
  productDescription: yup.string()
    .required('Product description is required')
    .max(255, 'Description cannot exceed 255 characters'),
  productPrice: yup.number()
    .required('Product price is required')
    .min(0, 'Price cannot be negative')
    .typeError('Price must be a number'),
  productCategory: yup.string()
    .required('Product category is required'),
  productImages: yup.array()
    .min(1, 'At least one product image is required'),
  productVideos: yup.array()
});

const DashboardPost = () => {
  const { categories } = useCategories();
  
  const { 
    register, 
    handleSubmit, 
    setValue, 
    watch, 
    setError,
    clearErrors,
    trigger, // Add trigger to manually trigger validation
    formState: { errors, touchedFields, isSubmitting } 
  } = useForm({
    resolver: yupResolver(validationSchema),
    mode: 'onChange', // Validate on change
    defaultValues: {
      productName: '',
      productDescription: '',
      productPrice: '',
      productCategory: '',
      productImages: [],
      productVideos: []
    }
  });

  const productImages = watch('productImages');
  const productVideos = watch('productVideos');

  const onSubmit = (data) => {
    // Handle form submission logic here
    console.log('Form submitted successfully:', data);
    // You would typically send this data to your API here
  };

  // Function to handle form submission errors
  const onError = (errors) => {
    console.log('Form validation errors:', errors);
  };

  // Function to handle form submission
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    
    // Manually trigger validation for all fields
    const isValid = await trigger();
    
    if (isValid) {
      handleSubmit(onSubmit, onError)(e);
    } else {
      console.log('Form validation failed');
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Post a product for sale</h2>
      
      <div className="row">
        <div className="col-6">
          <form onSubmit={handleFormSubmit}>
            <ProductFormFields 
              categories={categories}
              register={register}
              errors={errors}
              touchedFields={touchedFields}
              watch={watch}
              setError={setError}
              clearErrors={clearErrors}
            />

            <div className="mb-4">
              <label className="form-label">Upload product pictures*</label>
              <MediaUpload
                type="image"
                fieldName="productImages"
                setValue={setValue}
                values={productImages}
                maxFiles={4}
                required={true}
              />
              {errors.productImages && (
                <div className="text-danger small">{errors.productImages.message}</div>
              )}
            </div>

            <div className="mb-4">
              <label className="form-label">Upload product videos</label>
              <MediaUpload
                type="video"
                fieldName="productVideos"
                setValue={setValue}
                values={productVideos}
                maxFiles={4}
                required={false}
              />
            </div>

            <button 
              type="submit" 
              className="btn btn-primary w-100"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Posting...' : 'Post'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default DashboardPost;
