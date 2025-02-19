import { useParams } from "react-router";
import { teamMembers } from "../data/teamData.json" assert { type: "json" };

function Profile() {
    const { name } = useParams();
    const user = teamMembers.find((member) => member.name === name);
    return (
        <div>
            <h2>Profile</h2>
            <p>This is the profile page.</p>
            {user ? (
                <div>
                    <h3>{user.name}</h3>
                    <p>{user.role}</p>
                </div>
            ) : (
                <p>User not found</p>
            )}
        </div>  
    )
}

export default Profile;