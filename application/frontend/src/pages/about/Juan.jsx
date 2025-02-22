function JuanProfile() {
    return (
        <div className="py-5">
            {/* Hero Section */}
            <div className="row mb-3">

                <div className="col-12 col-lg-8">
                    <h1 className="display-2 fw-bold pb-3">
                        Meet Juan, the backend lead for this ecommerce store.
                    </h1>

                    <p className="lead mb-4 fs-5" >
                        Hello, I'm Juan. I am currently studying Computer Science at San Francisco State University. I am passionate about mobile app development and have been fortunate enough to be involved in a few projects pertaining mobile app development. Outside of programming, I am very passionate about music and I love to DJ!
                    </p>
                </div>


                <div className="col-12 col-lg-4 d-flex justify-content-end align-items-start">
                    <img 
                        src="/images/profile/juan.jpg" 
                        className="img-fluid rounded" 
                        alt="Default Image"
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
                            Volunteer Scouting App — recruits volunteers for distributing food donations.
                            <br />
                            Business District App — users request cleanup services for local business district in Richmond.
                        </p>
                    </div>

                    <div className="mb-5">
                        <h2 className="h6 text-uppercase mb-4">Skills & Interests</h2>
                        <div className="d-flex flex-wrap gap-3">
                        <span className="text-muted">Flutter</span>
                            <span className="text-muted">•</span>
                            <span className="text-muted">Dart</span>
                            <span className="text-muted">•</span>
                            <span className="text-muted">Web Development</span>
                            <span className="text-muted">•</span>
                            <span className="text-muted">Volunteering</span>
                        </div>
                    </div>

                    <div className="mt-5">
                        <h2 className="h6 text-uppercase mb-4">Get in touch</h2>
                        <div className="d-flex gap-4">
                            <a href="https://github.com/juanm0128" 
                               className="text-dark text-decoration-none"
                               target="_blank" 
                               rel="noopener noreferrer">
                                GitHub
                            </a>
                            <a href="https://www.linkedin.com/in/juanmora0128/" 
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

export default JuanProfile;