
function JoshuaProfile() {
    return (
        <div className="py-5">
            {/* Hero Section */}
            <div className="row mb-3">

                <div className="col-12 col-lg-8">
                    <h1 className="display-2 fw-bold pb-3">
                        Meet Joshua, the frontend lead for this ecommerce store.
                    </h1>

                    <p className="lead mb-4 fs-5" >
                        Hi, I'm Joshua — currently a Computer Science student at San Francisco State University, aspiring to become a software engineer. With 3+ years of experience in the field, I am passionate about technology, education, and making a positive impact. When I'm not coding, you can find me hiking 10+ miles on California's trails.
                    </p>
                </div>


                <div className="col-12 col-lg-4 d-flex justify-content-end align-items-start">
                    <img 
                        src="/public/images/profile/joshua.png" 
                        className="img-fluid rounded" 
                        alt="Joshua Garcia"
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
                            B.S. Computer Science, Minor in Information Systems, Cyber Security Certificate
                        </p>
                    </div>

                    <div className="mb-5">
                        <h2 className="h6 text-uppercase mb-4">Projects</h2>
                        <p className="lead">
                            Stock Market Watch List — A comprehensive tool for tracking and analyzing stock market investments
                        </p>
                    </div>

                    <div className="mb-5">
                        <h2 className="h6 text-uppercase mb-4">Skills & Interests</h2>
                        <div className="d-flex flex-wrap gap-3">
                            <span className="text-muted">JavaScript</span>
                            <span className="text-muted">•</span>
                            <span className="text-muted">React</span>
                            <span className="text-muted">•</span>
                            <span className="text-muted">Web Development</span>
                            <span className="text-muted">•</span>
                            <span className="text-muted">Hiking</span>
                            <span className="text-muted">•</span>
                            <span className="text-muted">Volunteering</span>
                        </div>
                    </div>

                    <div className="mt-5">
                        <h2 className="h6 text-uppercase mb-4">Get in touch</h2>
                        <div className="d-flex gap-4">
                            <a href="https://github.com/JoshuaR503" 
                               className="text-dark text-decoration-none"
                               target="_blank" 
                               rel="noopener noreferrer">
                                GitHub
                            </a>
                            <a href="https://www.linkedin.com/in/joshua-garcia-306001184/" 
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

export default JoshuaProfile;