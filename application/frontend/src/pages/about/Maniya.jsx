
function ManiyaProfile() {
    return (
        <div className="py-5">
            {/* Hero Section */}
            <div className="row mb-3">

                <div className="col-12 col-lg-8">
                    <h1 className="display-2 fw-bold pb-3">
                        Meet Maniya, the Team Lead for this ecommerce store.
                    </h1>

                    <p className="lead mb-4 fs-5" >
                        Hey There! I'm Maniya — I'm a Computer Science graduate student at San Francisco State University. I'm passionate about building innovative software solutions and exploring the intersection of technology and creativity. When I'm not coding, I enjoy writing, reading, and going for long drives!                    </p>
                </div>


                <div className="col-12 col-lg-4 d-flex justify-content-end align-items-start">
                    <img
                        src="/images/profile/maniya.jpeg"
                        className="img-fluid rounded"
                        alt="Maniya Kohli"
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
                            M.S. Computer Science
                        </p>
                    </div>

                    <div className="mb-5">
                        <h2 className="h6 text-uppercase mb-4">Projects</h2>
                        <p className="lead">
                            TreeFlow Integration Framework - A framework for implementing a General Tree system with cross- referencing.
                            LoyaltyPay Integration System - A system for managing loyalty programs and rewards.
                            TeamSync Archival Engine - A comprehensive solution that automates the archival of an organization's data, enabling seamless export to Microsoft OneDrive account while ensuring security, efficiency, and compliance with organizational standards.

                        </p>
                    </div>

                    <div className="mb-5">
                        <h2 className="h6 text-uppercase mb-4">Skills & Interests</h2>
                        <div className="d-flex flex-wrap gap-3">
                            <span className="text-muted">Java</span>
                            <span className="text-muted">•</span>
                            <span className="text-muted">Node.js</span>
                            <span className="text-muted">•</span>
                            <span className="text-muted">MongoDB</span>
                            <span className="text-muted">•</span>
                            <span className="text-muted">ElasticSearch</span>
                            <span className="text-muted">•</span>
                            <span className="text-muted">Writing</span>
                        </div>
                    </div>

                    <div className="mt-5">
                        <h2 className="h6 text-uppercase mb-4">Get in touch</h2>
                        <div className="d-flex gap-4">
                            <a href="https://github.com/Maniya-Kohli"
                               className="text-dark text-decoration-none"
                               target="_blank"
                               rel="noopener noreferrer">
                                GitHub
                            </a>
                            <a href="https://www.linkedin.com/in/maniya-kohli-719577223/"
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

export default ManiyaProfile;