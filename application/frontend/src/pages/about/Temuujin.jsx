
function TemuujinProfile() {
    return (
        <div className="py-5">
            {/* Hero Section */}
            <div className="row mb-3">

                <div className="col-12 col-lg-8">
                    <h1 className="display-2 fw-bold pb-3">
                        Meet Temuujin, the github master for this ecommerce store.
                    </h1>

                    <p className="lead mb-4 fs-5" >
                        Hi, I'm Temuujin — currently a Computer Science student at San Francisco State University
                    </p>
                </div>


                <div className="col-12 col-lg-4 d-flex justify-content-end align-items-start">
                    <img 
                        src="/public/images/profile/temuujin.png" 
                        className="img-fluid rounded" 
                        alt="Temuujin Otgonbayar"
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
                            B.S. Computer Science
                        </p>
                    </div>

                    <div className="mb-5">
                        <h2 className="h6 text-uppercase mb-4">Projects</h2>
                        <p className="lead">
                            Online Storage - Tool to store image and files online
                        </p>
                    </div>

                    <div className="mb-5">
                        <h2 className="h6 text-uppercase mb-4">Skills & Interests</h2>
                        <div className="d-flex flex-wrap gap-3">
                            <span className="text-muted">JavaScript</span>
                            <span className="text-muted">•</span>
                            <span className="text-muted">React</span>
                            <span className="text-muted">•</span>
                            <span className="text-muted">Basketball</span>
                            <span className="text-muted">•</span>
                            <span className="text-muted">Soccer</span>
                        </div>
                    </div>

                    <div className="mt-5">
                        <h2 className="h6 text-uppercase mb-4">Get in touch</h2>
                        <div className="d-flex gap-4">
                            <a href="https://github.com/temukaO" 
                               className="text-dark text-decoration-none"
                               target="_blank" 
                               rel="noopener noreferrer">
                                GitHub
                            </a>
                            <a href="https://www.linkedin.com/in/temuujin-otgonbayar-622571252/" 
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

export default TemuujinProfile;