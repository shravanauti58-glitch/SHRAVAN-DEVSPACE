
import { motion } from "framer-motion";
import {
  FiArrowDown,
  FiArrowUpRight,
  FiGithub,
  FiLinkedin,
  FiCode
} from "react-icons/fi";

function Hero() {
  return (
    <section className="hero section reveal" id="home">

      <div className="hero-glow hero-glow-one"></div>
      <div className="hero-glow hero-glow-two"></div>

      <div className="container hero-container">

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <div className="hero-status">
            <span className="status-dot"></span>
            AVAILABLE FOR OPPORTUNITIES
          </div>

          <p className="hero-intro">HELLO, I'M</p>

          <h1 className="hero-title">
            Auti Shravan
            <span className="gradient-text"> Rajkumar.</span>
          </h1>

          <h2 className="hero-subtitle">
            Developer & <span className="gradient-text">Tech Enthusiast</span>
          </h2>

          <p className="hero-description">
            I build modern digital experiences through creative
            problem-solving, technology, and continuous learning.
            Welcome to my digital space.
          </p>

          <div className="hero-buttons">

            <a href="#projects" className="primary-button">
              Explore My Work
              <FiArrowUpRight size={19} />
            </a>

            <a href="#contact" className="secondary-button">
              Contact Me
            </a>

          </div>

         <div className="hero-socials">
  <span>FOLLOW ME</span>

  <a
    href="https://github.com/shravanauti58-glitch"
    target="_blank"
    rel="noreferrer"
    aria-label="GitHub Profile"
  >
    <FiGithub size={20} />
  </a>

  <a
    href="https://www.linkedin.com/in/shravan-auti-0b7b78402/"
    target="_blank"
    rel="noreferrer"
    aria-label="LinkedIn Profile"
  >
    <FiLinkedin size={20} />
  </a>
</div>

        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >

          <div className="hero-image-wrapper">

            <div className="hero-image-ring"></div>

            <div className="hero-image">
              <img
                src="/images/profile.png"
                alt="Auti Shravan Rajkumar"
              />
            </div>

          </div>

          <div className="floating-card floating-card-top">
            <FiCode size={21} />
            <div>
              <strong>Creative Mind</strong>
              <span>Building Digital Solutions</span>
            </div>
          </div>

          <div className="floating-card floating-card-bottom">
            <span className="floating-card-icon">✦</span>
            <div>
              <strong>Always Learning</strong>
              <span>Growing Every Day</span>
            </div>
          </div>

        </motion.div>

      </div>

      <a href="#about" className="scroll-indicator">
        <FiArrowDown size={17} />
        SCROLL TO EXPLORE
      </a>

    </section>
  );
}

export default Hero;
