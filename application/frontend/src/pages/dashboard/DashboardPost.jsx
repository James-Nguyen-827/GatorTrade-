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

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNavigate } from 'react-router-dom';

import { useAuth } from '../../contexts/AuthContext';
import apiClient from '../../utils/apiClient';
import MediaUpload from '../../components/dashboard/post/MediaUpload';
import ProductFormFields from '../../components/dashboard/post/ProductFormFields';
import { useCategories } from '../../contexts/CategoriesContext';
import SuccessModal from '../../components/modals/SuccessModal';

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
  // Navigation and state management hooks
  const navigate = useNavigate();
  const { user } = useAuth();
  const { categories } = useCategories();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Form handling with react-hook-form
  const { 
    register, 
    handleSubmit, 
    setValue, 
    watch, 
    setError: setFormError,
    clearErrors,
    trigger,
    formState: { errors, touchedFields } 
  } = useForm({
    resolver: yupResolver(validationSchema),
    mode: 'onChange',
    defaultValues: {
      productName: '',
      productDescription: '',
      productPrice: '',
      productCategory: '',
      productImages: [],
      productVideos: []
    }
  });

  // Watch form fields for real-time updates
  const productImages = watch('productImages');
  const productVideos = watch('productVideos');

  // Handle form submission and product creation
  const onSubmit = async (data) => {
    try {
      setIsSubmitting(true);
      setError('');

      // Create FormData to handle file uploads
      const formData = new FormData();
      formData.append('name', data.productName);
      formData.append('description', data.productDescription);
      formData.append('price', data.productPrice);
      formData.append('categoryId', data.productCategory);
      formData.append('userId', user.id);

      // Append images
      if (data.productImages && data.productImages.length > 0) {
        data.productImages.forEach((file) => {
          formData.append('media', file);
        });
      }

      // Append videos
      if (data.productVideos && data.productVideos.length > 0) {
        data.productVideos.forEach((file) => {
          formData.append('media', file);
        });
      }

      const response = await apiClient.post('/api/products', 
        formData, {
        headers: {'Content-Type': 'multipart/form-data',},
      });

      if (response.status === 201) {
        setShowSuccessModal(true);
      }

    } catch (err) {
      console.error('Error creating product:', err);
      setError(err.error || 'Failed to create product. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Function to handle form submission errors
  const onError = (errors) => {
    console.log('Form validation errors:', errors);
  };

  // Function to handle form submission with validation
  const handleFormSubmit = async (e) => {

    e.preventDefault();

    const isValid = await trigger();

    if (isValid) {
      handleSubmit(onSubmit, onError)(e);
    } else {
      console.log('Form validation failed');
    }
  };

  return (
    <div className="container mt-4">

      <SuccessModal 
        show={showSuccessModal} 
        action={() => navigate('/dashboard')}
        message={
          <>
            Post successfully sent. Please note<br />
            it may take up to 24 hours before<br />
            it gets reviewed by an admin
          </>
        }
      />

      <h2 className="mb-4">Post a product for sale</h2>
      
      {error && <div className="alert alert-danger">{error}</div>}
      
      <div className="row">
        <div className="col-6">
          <form onSubmit={handleFormSubmit}>
            {/* Product details form fields */}
            <ProductFormFields 
              categories={categories}
              register={register}
              errors={errors}
              touchedFields={touchedFields}
              watch={watch}
              setError={setFormError}
              clearErrors={clearErrors}
            />

            {/* Product images upload section */}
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

            {/* Product videos upload section */}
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

            {/* Submit button with loading state */}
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
