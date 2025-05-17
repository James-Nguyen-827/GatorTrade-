function LoadingSkeleton() {
  return (
    <div className="container mt-4">
      {/* Breadcrumb Skeleton */}
      <div className="placeholder-glow mb-4">
        <span className="placeholder col-4"></span>
      </div>

      {/* Title Skeleton */}
      <div className="placeholder-glow mb-4">
        <span className="placeholder col-6"></span>
      </div>

      {/* Image Gallery Skeleton */}
      <div className="row">
        <div className="col-lg-7">
          <div className="row">
            {[1, 2, 3].map((num) => (
              <div key={num} className="col-md-4 mb-3">
                <div 
                  className="placeholder col-12"
                  style={{ height: "200px" }}
                ></div>
              </div>
            ))}
          </div>

          {/* Description Skeleton */}
          <div className="placeholder-glow mt-4">
            <h4 className="placeholder col-4 mb-3"></h4>
            <p className="placeholder col-12 mb-2"></p>
            <p className="placeholder col-12 mb-2"></p>
            <p className="placeholder col-8"></p>
          </div>

          {/* Price and Category Skeleton */}
          <div className="row mt-4">
            <div className="col-md-6">
              <h4 className="placeholder col-8 mb-3"></h4>
              <p className="placeholder col-4"></p>
            </div>
            <div className="col-md-6">
              <h4 className="placeholder col-8 mb-3"></h4>
              <p className="placeholder col-6"></p>
            </div>
          </div>
        </div>

        {/* Message Form Skeleton */}
        <div className="col-lg-5">
          <div className="placeholder-glow mt-4">
            <h5 className="placeholder col-8 mb-3"></h5>
            <div className="placeholder col-12 mb-3" style={{ height: "120px" }}></div>
            <div className="placeholder col-4"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoadingSkeleton; 