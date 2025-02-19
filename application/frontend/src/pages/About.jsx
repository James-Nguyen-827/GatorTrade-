import {Link} from "react-router"
import { teamMembers } from "../data/teamData.json" assert { type: "json" };

function About() {
    return (
      <div>
        <h2>About Us</h2>
        <p>This is the about page.</p>

        <ul>
          {teamMembers.map((member) => (
            <li key={member.id}>
              <Link to={`/about/${member.name}`}>{member.name}</Link>
            </li>
          ))}
        </ul>
      </div>
    );
  }
  
export default About;
  