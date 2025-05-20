import React, { useEffect } from 'react';
import { TextField, TextAreaField, NumberField, SelectField } from '../../forms';
import MediaUpload from './MediaUpload';

/**
 * Form fields for creating/editing a product listing.
 * Handles validation for product name and description length (max 255 chars).
 * Integrates with React Hook Form for form state and validation.
 * 
 * @param {Object} props
 * @param {Array<{value: string, label: string}>} props.categories - Product categories for dropdown
 * @param {Function} props.register - React Hook Form register function
 * @param {Object} props.errors - React Hook Form validation errors
 * @param {Function} props.watch - React Hook Form watch function for field values
 * @param {Function} props.setError - Function to set field errors
 * @param {Function} props.setValue - React Hook Form setValue function
 * @param {Array} props.productImages - Current product images array
 * @param {Array} props.productVideos - Current product videos array
 */
const ProductFormFields = ({
  categories,
  register,
  errors,
  watch,
  setError,
  setValue,
  productImages,
  productVideos
}) => {

  // Watch for changes to these fields to provide real-time feedback
  const productName = watch('productName');
  const productDescription = watch('productDescription');

  // Create a reusable validation function
  const validateFieldLength = (fieldName, value, maxLength) => {
    if (value && value.length > maxLength) {
      setError(fieldName, {
        type: 'manual',
        message: `${fieldName === 'productName' ? 'Product name' : 'Description'} cannot exceed ${maxLength} characters`
      });
      return true;
    }
    return false;
  };

  // Set up real-time validation
  useEffect(() => {
    // Only validate the field that changed
    if (productName !== undefined) {
      validateFieldLength('productName', productName, 255);
    }
    if (productDescription !== undefined) {
      validateFieldLength('productDescription', productDescription, 255);
    }
  }, [productName, productDescription, setError]);

  return (
    <>
      <SelectField
        id="productCategory"
        name="productCategory"
        label="Product Category"
        options={categories}
        register={register}
        errors={errors}
      />

      <TextField
        id="productName"
        name="productName"
        label="Product name"
        placeholder="Enter the product name (e.g. Software Engineering)"
        register={register}
        errors={errors}
      />

      <TextAreaField
        id="productDescription"
        name="productDescription"
        label="Product description"
        placeholder="Enter a description of the product you're selling. If this material relates to specific class enter class number e.g. CSC 413"
        maxLength={255}
        register={register}
        errors={errors}
      />

      <NumberField
        id="productPrice"
        name="productPrice"
        label="Product Price"
        placeholder="43.29"
        prefix="$"
        register={register}
        errors={errors}
      />

      {/* Product images upload section */}
      <div className="">
        <label className="form-label">Upload product pictures <strong className='text-danger'>*</strong></label>
        <MediaUpload
          type="image"
          fieldName="productImages"
          setValue={setValue}
          values={productImages}
          maxFiles={4}
        />
        {errors.productImages && (
          <div className="text-danger small pb-3 fw-bold">{errors.productImages.message}</div>
        )}
      </div>

      {/* Product videos upload section */}
      <div className="">
        <label className="form-label">Upload product videos</label>
        <MediaUpload
          type="video"
          fieldName="productVideos"
          setValue={setValue}
          values={productVideos}
          maxFiles={4}
        />
      </div>
    </>
  );
};

export default ProductFormFields; 