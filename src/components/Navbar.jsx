
import { useState } from "react";
import { FiMenu, FiX, FiGithub, FiLinkedin } from "react-icons/fi";


const navigation = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Education", href: "#education" },
  { name: "Certificates", href: "#certificates" },
  { name: "Contact", href: "#contact" },
];


function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar-container">

        <a href="#home" className="navbar-logo">
          <span className="logo-symbol">{"<"}</span>
          PORTFOLIO
          <span className="logo-symbol">{" />"}</span>
        </a>

        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.name}
            </a>
          ))}
        </nav>

        <div className="navbar-right">

         <a
  href="https://github.com/shravanauti58-glitch"
  target="_blank"
  rel="noreferrer"
  aria-label="GitHub Profile"
>
  <FiGithub size={19} />
</a>

<a
  href="https://www.linkedin.com/in/shravan-auti-0b7b78402/"
  target="_blank"
  rel="noreferrer"
  aria-label="LinkedIn Profile"
>
  <FiLinkedin size={19} />
</a>

          <a href="#contact" className="nav-contact">
            Let's Talk <span>↗</span>
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>

        </div>
      </div>
    </header>
  );
}

export default Navbar;
