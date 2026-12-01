import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">MovieBook</Link>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/">Movies</Link>
        <Link to="/">Theatres</Link>

      </div>
    </nav>
  );
};

export default Navbar;