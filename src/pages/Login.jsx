import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [touched, setTouched] = useState({});
  const { login } = useAuth();
  const navigate = useNavigate();

  const emailError = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ? "Enter a valid email." : "";
  const passwordError = password.length < 6 ? "Password must be at least 6 characters." : "";
  const isValid = !emailError && !passwordError;

  function handleSubmit(e) {
    e.preventDefault();
    if (!isValid) return;
    login(email.trim());
    navigate("/dashboard");
  }

  return (
    <section className="card auth-card">
      <h2>Login</h2>
      <form onSubmit={handleSubmit} className="form-stack" noValidate>
        <input
          type="email"
          placeholder="Email *"
          value={email}
          onChange={(e) => { setEmail(e.target.value); setTouched((t) => ({ ...t, email: true })); }}
        />
        {touched.email && emailError && <small className="err">{emailError}</small>}

        <input
          type="password"
          placeholder="Password *"
          value={password}
          onChange={(e) => { setPassword(e.target.value); setTouched((t) => ({ ...t, password: true })); }}
        />
        {touched.password && passwordError && <small className="err">{passwordError}</small>}

        <button type="submit" disabled={!isValid} className="btn btn-primary">Sign In</button>
      </form>
      <p className="muted" style={{ marginTop: "10px" }}>
        New user? <Link to="/signup">Create an account</Link>
      </p>
    </section>
  );
}

export default Login;
