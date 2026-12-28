import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="card" style={{ textAlign: "center" }}>
      <h1>404 – Page Not Found</h1>
      <p className="muted">The page you requested does not exist.</p>
      <Link to="/" className="btn btn-primary" style={{ display: "inline-block", marginTop: "12px" }}>
        Go Home
      </Link>
    </section>
  );
}

export default NotFound;
