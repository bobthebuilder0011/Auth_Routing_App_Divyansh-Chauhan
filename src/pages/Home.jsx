import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="card">
      <h1>Welcome to Auth &amp; Routing App</h1>
      <p>Multi-page React application with React Router v6, Context API Authentication, Protected Routes, and React Testing Library.</p>
      <div className="btn-row" style={{ marginTop: "14px" }}>
        <Link to="/login" className="btn btn-primary">Login</Link>
        <Link to="/signup" className="btn btn-secondary">Sign Up</Link>
        <Link to="/profile/101" className="btn btn-secondary">Sample Profile (/profile/101)</Link>
        <Link to="/order/ORD-500" className="btn btn-secondary">Sample Order (/order/ORD-500)</Link>
      </div>
    </section>
  );
}

export default Home;
