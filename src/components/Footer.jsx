import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Company Info */}

        <div className="footer-about">

          <h2>ALPHA PROJECTS</h2>

          <p className="footer-tagline">
            B R E A T H &nbsp; A I R
          </p>

          <p>
            Delivering reliable, energy-efficient,
            and innovative HVAC solutions for
            commercial and industrial establishments
            across India.
          </p>

        </div>

        {/* Quick Links */}

        <div className="footer-links">

          <Link to="/">Home</Link>

          <Link to="/services">Services</Link>

          <Link to="/gallery">Gallery</Link>

          <Link to="/about">About Us</Link>

          <Link to="/contact">Contact</Link>

        </div>

        {/* Services */}

        <div className="footer-links">

          <h3>Our Services</h3>

          <p>HVAC Installation</p>

          <p>Ventilation Systems</p>

          <p>AMC Maintenance</p>

          <p>Industrial HVAC Solutions</p>

          <p>Testing & Commissioning</p>

        </div>

        {/* Contact */}

        <div className="footer-contact">

          <h3>Contact Info</h3>

          <p>📞 +91 9876543210</p>

          <p>📧 alphaprojects@gmail.com</p>

          <p>
            📍 Hyderabad, Telangana, India
          </p>

        </div>

      </div>

      {/* Bottom Footer */}

      <div className="footer-bottom">

        <p>
          © 2026 ALPHA PROJECTS. All Rights Reserved.
        </p>

      </div>

    </footer>
  );
}

export default Footer;