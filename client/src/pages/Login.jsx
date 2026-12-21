import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const fillDemoCredentials = () => {
    setEmail("sample@gmail.com");
    setPassword("sample@123");
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter both email and password.");
      return;
    }

    try {
      setSubmitting(true);
      await login(email, password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="page-card auth-card">
        <div className="auth-header">
          <span className="auth-badge">Student Portal</span>
          <h2>Welcome Back</h2>
          <p className="auth-subtitle">Sign in to access your StudyAI workspace</p>
        </div>

        <div className="demo-credentials-box">
          <div className="demo-header">
            <strong>Demo Login Credentials</strong>
            <button type="button" className="btn-autofill" onClick={fillDemoCredentials}>
              Auto-Fill
            </button>
          </div>
          <div className="demo-details">
            <div><span>Name:</span> <code>sample</code></div>
            <div><span>Email:</span> <code>sample@gmail.com</code></div>
            <div><span>Password:</span> <code>sample@123</code></div>
          </div>
        </div>

        {error && <div className="auth-error-banner">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          <div className="form-group">
            <label htmlFor="login-email">Email Address</label>
            <input
              id="login-email"
              type="email"
              placeholder="sample@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              placeholder="sample@123"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="btn-primary btn-full" disabled={submitting}>
            {submitting ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <p className="auth-footer">
          Don&apos;t have an account? <Link to="/register">Create one here</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
