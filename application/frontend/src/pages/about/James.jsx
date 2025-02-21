
function JamesProfile() {
  return (
      <div className="py-5">
          {/* Hero Section */}
          <div className="row mb-3">

              <div className="col-12 col-lg-8">
                  <h1 className="display-2 fw-bold pb-3">
                      Meet James, a frontend contributor for this ecommerce store.
                  </h1>

                  <p className="lead mb-4 fs-5" >
                      Hi, I'm James — I'm a Computer Science and Biology minor student at San Francisco State University, with plans for a Masters in Biology to work in the Bio-Tech/Infomatics field
                  </p>
              </div>


              <div className="col-12 col-lg-4 d-flex justify-content-end align-items-start">
                  <img 
                      src="/images/profile/James.jpg" 
                      className="img-fluid rounded" 
                      alt="James Nguyen"
                      style={{ 
                          width: '300px',
                          height: '300px',
                          objectFit: 'cover'
                      }}
                  />
              </div>

          </div>

          {/* Biography */}
          <div className="row">
              <div className="col-12">

                  <div className="mb-5">
                      <h2 className="h6 text-uppercase mb-4">Education</h2>
                      <p className="lead">
                          San Francisco State University — 
                          <br />
                          B.S. Computer Science, Minor in Biology
                      </p>
                  </div>

                  <div className="mb-5">
                      <h2 className="h6 text-uppercase mb-4">Projects</h2>
                      <p className="lead">
                          3D Cam — A microscope capable of tilting at various angles to capture and digitally track the Z-axis movement of swimming Stentors


                      </p>
                  </div>

                  <div className="mb-5">
                      <h2 className="h6 text-uppercase mb-4">Skills & Interests</h2>
                      <div className="d-flex flex-wrap gap-3">
                          <span className="text-muted">Java</span>
                          <span className="text-muted">•</span>
                          <span className="text-muted">Guitar</span>
                          <span className="text-muted">•</span>
                          <span className="text-muted">Photography</span>
                          <span className="text-muted">•</span>
                          <span className="text-muted">3D Printing</span>
                          <span className="text-muted">•</span>
                          <span className="text-muted">Table Top Games</span>
                      </div>
                  </div>

                  <div className="mt-5">
                      <h2 className="h6 text-uppercase mb-4">Get in touch</h2>
                      <div className="d-flex gap-4">
                          <a href="https://github.com/James-Nguyen-827" 
                             className="text-dark text-decoration-none"
                             target="_blank" 
                             rel="noopener noreferrer">
                              GitHub
                          </a>
                          <a href="https://www.linkedin.com/in/james-nguyen-0a10a125a/" 
                             className="text-dark text-decoration-none"
                             target="_blank" 
                             rel="noopener noreferrer">
                              LinkedIn
                          </a>
                      </div>
                  </div>
              </div>
          </div>
      </div>
  );
}

export default JamesProfile;