import { Link } from "react-router-dom";

import SearchBar from "./SearchBar";

import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        CineScope
      </Link>

      <SearchBar />

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/discover">Discover</Link>

        <Link to="/watchlist">❤️ Watchlist</Link>
      </div>
    </nav>
  );
}

export default Navbar;
