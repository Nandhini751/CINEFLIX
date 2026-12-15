
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        CINI<span>FLIX</span>
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/explore">Explore</Link>
        <Link to="/trending">Trending</Link>
        <Link to="/watchlist">My Watchlist</Link>
        <Link to="/login">Login</Link>
        <Link to="/search">Search</Link>
        <Link to="/history">History</Link>
      </div>
    </nav>
  );
}

export default Navbar;
