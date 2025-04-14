import React from 'react';

const UserProducts = () => {
  // Mock data - replace with actual data from your backend
  const products = [
    {
      id: 1,
      name: 'Sample Product 1',
      description: 'Product description...',
      price: 99.99,
      image: '/path/to/image.jpg'
    },
    {
      id: 2,
      name: 'Sample Product 2',
      description: 'Product description...',
      price: 149.99,
      image: '/path/to/image.jpg'
    }
  ];

  return (
    <div className="d-flex flex-column gap-3">
      {products.length === 0 ? (
        <div className="alert alert-info">
          You haven't posted any products yet.
        </div>
      ) : (
        products.map((product) => (
          <div key={product.id} className="card">
            <div className="card-body d-flex justify-content-between align-items-start">
              <div>
                <h5 className="card-title">{product.name}</h5>
                <p className="card-text text-muted">{product.description}</p>
                <p className="card-text">
                  <strong>${product.price.toFixed(2)}</strong>
                </p>
              </div>
              <div className="bg-light" style={{ width: '80px', height: '80px' }}>
                <span className="text-muted d-flex align-items-center justify-content-center h-100">
                  product image
                </span>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default UserProducts; 