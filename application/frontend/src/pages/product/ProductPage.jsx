import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { mockProducts } from "../../mocks/productsData";
import { API_URL } from "../../utils/constants";

function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Replace with real fetch logic
    const fetchProduct = async () => {
      try {
        // Simulating API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const url = `${API_URL}/api/products/${id}`;
        const response = await fetch(url);
        const data = await response.json();

        console.log(url);
        
        setProduct(data.data);
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="container mt-4">
        <div className="row">
          <div className="col-lg-7 col-12">
            <div className="placeholder-glow">
              <div className="placeholder col-12 mb-3" style={{ height: "200px" }}></div>
              <div className="placeholder col-6 mb-3"></div>
              <div className="placeholder col-8 mb-3"></div>
              <div className="placeholder col-4 mb-3"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger">
          Product not found
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h1 className="mb-4">{product.name}</h1>

      {/* Product Details */}
      <div className="row">
        <div className="col-lg-7 col-12">

          {/* Image Gallery */}
          <div className="row">
            {[1, 2, 3].map((num) => (
              <div key={num} className="col-md-4 mb-3">
                <div className="bg-light d-flex align-items-center justify-content-center" style={{ height: "200px", border: "1px solid #dee2e6", borderRadius: "4px" }}>
                  <svg className="placeholder-image" width="64" height="64" xmlns="http://www.w3.org/2000/svg">
                    <rect width="64" height="64" fill="#dee2e6"/>
                    <text x="50%" y="50%" fill="#6c757d" dominantBaseline="middle" textAnchor="middle">Image</text>
                  </svg>
                </div>
              </div>
            ))}
          </div>

          {/* Product Description */}
          <div className="row pb-4">
            <div className="col-12 py-3">
              <h4 className="fw-bold">Product description:</h4>
              <p className="fs-5">
                {product.description}
              </p>
            </div>

            <div className="col-md-6">
              <h4 className="fw-bold">Product Price:</h4>
              <p className="fs-5">
                ${product.price}
              </p>
            </div>

            <div className="col-md-6">
              <h4 className="fw-bold">Product Category:</h4>
              <p className="fs-5">
                {product.category}
              </p>
            </div>
          </div>

          <button className={`btn w-100 py-2 btn-primary`}>
            Message seller
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductPage;
