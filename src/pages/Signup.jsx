import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [touched, setTouched] = useState({});
  const { signup } = useAuth();
  const navigate = useNavigate();

  const emailError = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ? "Enter a valid email." : "";
  const passwordError = password.length < 6 ? "Password must be at least 6 characters." : "";
  const confirmError = !confirm || confirm !== password ? "Passwords do not match." : "";
  const isValid = !emailError && !passwordError && !confirmError;

  function handleSubmit(e) {
    e.preventDefault();
    if (!isValid) return;
    signup(email.trim());
    navigate("/dashboard");
  }

  return (
    <section className="card auth-card">
      <h2>Sign Up</h2>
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

        <input
          type="password"
          placeholder="Confirm Password *"
          value={confirm}
          onChange={(e) => { setConfirm(e.target.value); setTouched((t) => ({ ...t, confirm: true })); }}
        />
        {touched.confirm && confirmError && <small className="err">{confirmError}</small>}

        <button type="submit" disabled={!isValid} className="btn btn-primary">Create Account</button>
      </form>
      <p className="muted" style={{ marginTop: "10px" }}>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </section>
  );
}

export default Signup;
