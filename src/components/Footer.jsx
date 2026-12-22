
import { FiGithub, FiLinkedin, FiArrowUp } from "react-icons/fi";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-top">
          <a href="#home" className="footer-logo">
            <span>{"<"}</span> DEVSPACE <span>{"/>"}</span>
          </a>

          <p>
            Building digital experiences with creativity,
            technology, and continuous learning.
          </p>

          <div className="footer-socials">
            <a
              href="https://github.com/shravanauti58-glitch"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FiGithub size={20} />
            </a>

            <a
              href="https://www.linkedin.com/in/shravan-auti-0b7b78402/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FiLinkedin size={20} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Auti Shravan Rajkumar.
            All rights reserved.
          </p>

          <a href="#home" className="back-to-top">
            Back to Top <FiArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
