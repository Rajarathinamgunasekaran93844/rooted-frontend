import { Link } from "react-router-dom";
import rootedLogo from "../../assets/rooted_logo_optimized.png";
import {
  FaInstagram,
  FaYoutube,
  FaFacebookF,
  // FaLinkedinIn,
} from "react-icons/fa";

import "./Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <h2 className="footer-heading">Explore ROOTED</h2>
      <div className="footer-container">

        {/* Brand */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <img src={rootedLogo} alt="ROOTED" />
          </Link>

          <p>
            Preserving India's endangered musical traditions through film,
            sound, and cultural memory.
          </p>
           <div className="footer-socials">
            <a
              href="https://www.instagram.com/rooted_music?dmpr=cGRscmVkNmxpOW1h"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>

            <a
              href="https://www.youtube.com/@RootedMusicResearch"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
            >
              <FaYoutube />
            </a>

            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <FaFacebookF />
            </a>

            {/* <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn />
            </a> */}
          </div>
        </div>

        {/* Navigation */}
        <div className="footer-section">
          <h3>EXPLORE</h3>

          <Link to="/">Home</Link>
          <Link to="/mission">Mission</Link>
          <Link to="/instruments">Instruments</Link>
          <Link to="/archives">Archives</Link>
        </div>

        {/* More Links */}
        <div className="footer-section">
          <h3>DISCOVER</h3>

          <Link to="/research">Research</Link>
          <Link to="/youtube">YouTube</Link>
          <Link to="/deliverables">Deliverables</Link>
          <Link to="/subscribe">Subscribe</Link>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h3>CONNECT</h3>

          <a href="mailto:hello@rooted.com">
            hello@rooted.com
          </a>

          <Link to="/youtube">YouTube</Link>
          <Link to="/subscribe">Newsletter</Link>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">
        <p>© {currentYear} ROOTED. All Rights Reserved.</p>

        <p>Preserving Sound. Protecting Memory.</p>
      </div>
    </footer>
  );
}

export default Footer;
