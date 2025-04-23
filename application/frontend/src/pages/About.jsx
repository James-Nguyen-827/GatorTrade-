import { Link } from "react-router";
import teamMembers from "../data/teamData";

function About() {
  
  return (
    <div className="container py-5">
      {/* Hero Section */}
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold mb-3">
          SFSU Marketplace, the quickest way for students to sell and exchange items. 
        </h1>
        <p className="lead text-muted mb-4">
          Meet the team behind SFSU Marketplace:
        </p>
      </div>

      {/* Team Grid */}
      <div className="row g-4 mb-5">
        {teamMembers.map((member) => (
          <div key={member.id} className="col-12 col-lg-3">
            <Link 
              to={`/about/${member.slug}`} 
              className="text-decoration-none text-dark"
            >
              <div className="card border-0 bg-light position-relative">
                <img
                  src={member.image}
                  className="card-img-top rounded-0"
                  alt={member.name}
                  
                  style={{
                    height: '400px',
                    objectFit: 'cover',
                    filter: 'grayscale(100%)'
                  }}
                />
                <div className="position-absolute bottom-0 start-0 w-100 p-3 bg-light">
                  <h5 className="card-title mb-1">{member.name}</h5>
                  <p className="card-text text-muted mb-0">{member.role}</p>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>

    </div>
  );
}

export default About;
  