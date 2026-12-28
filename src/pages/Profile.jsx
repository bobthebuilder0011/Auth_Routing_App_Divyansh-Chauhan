import { useParams } from "react-router-dom";

function Profile() {
  const { userId } = useParams();
  return (
    <section className="card">
      <h2>User Profile</h2>
      <p>Viewing dynamic profile for <strong>User ID: {userId}</strong></p>
    </section>
  );
}

export default Profile;
