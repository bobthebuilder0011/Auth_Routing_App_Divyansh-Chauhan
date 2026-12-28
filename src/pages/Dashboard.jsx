import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Counter from "../components/Counter";

function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <section className="card">
      <div className="card-header">
        <h2>Protected Dashboard</h2>
        <button type="button" onClick={logout} className="btn btn-danger">Logout</button>
      </div>
      <p>Welcome, <strong>{user?.name}</strong> ({user?.email})</p>
      <div className="btn-row" style={{ margin: "12px 0" }}>
        <Link to={`/profile/${user?.id || "101"}`} className="btn btn-secondary">My Profile</Link>
        <Link to="/order/ORD-500" className="btn btn-secondary">View Order #ORD-500</Link>
      </div>
      <Counter />
    </section>
  );
}

export default Dashboard;
