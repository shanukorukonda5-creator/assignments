import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Home() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="page-card hero-card">
      <h2>Welcome to StudyAI</h2>
      <p>Organize your study tasks, track deadlines, and boost productivity across every subject.</p>
      <div className="hero-actions">
        {isAuthenticated ? (
          <Link to="/dashboard" className="btn-primary" style={{ textDecoration: "none" }}>
            Go to Dashboard
          </Link>
        ) : (
          <>
            <Link to="/login" className="btn-primary" style={{ textDecoration: "none" }}>
              Login to Start
            </Link>
            <Link to="/register" className="btn-sm" style={{ textDecoration: "none" }}>
              Create Account
            </Link>
          </>
        )}
      </div>
    </div>
  );
}

export default Home;
