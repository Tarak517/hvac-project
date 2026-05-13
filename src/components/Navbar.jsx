import { NavLink, Link } from "react-router-dom";
import logoImg from "../assets/logo.png";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="nav-left">
        <img src={logoImg} alt="logo" className="nav-image" />

        <Link to="/" className="logo-text">
          <h1>ALPHA PROJECTS</h1>
     <h3 className="tagline">
  B R E A T H&nbsp;&nbsp;A I R
</h3>
        </Link>
      </div>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/projects">Gallery</NavLink>
        <NavLink to="/services">Services</NavLink>
        <NavLink to="/about">About Us</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </div>

    </nav>
  );
}

export default Navbar;