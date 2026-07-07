import { Link } from "react-router-dom";

import "../styles/ErrorPage.css";

function ErrorPage() {
  return (
    <div className="error-page">
      <h1>404</h1>

      <h2>Oops! Page not found.</h2>

      <p>The page you're looking for doesn't exist.</p>

      <Link to="/" className="home-btn">
        Back to Home
      </Link>
    </div>
  );
}

export default ErrorPage;
