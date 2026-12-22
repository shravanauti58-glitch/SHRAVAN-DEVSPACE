
import { motion } from "framer-motion";
import { FiBookOpen, FiCode, FiMapPin, FiArrowUpRight } from "react-icons/fi";

function About() {
  const highlights = [
    {
      icon: <FiBookOpen />,
      title: "Education",
      description: "Diploma in Information Technology",
    },
    {
      icon: <FiCode />,
      title: "Development",
      description: "Web Development & Programming",
    },
    {
      icon: <FiMapPin />,
      title: "Location",
      description: "Maharashtra, India",
    },
  ];

  return (
<section className="about section reveal" id="about">
          <div className="container">
        <motion.div
          className="about-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-tag">GET TO KNOW ME</span>
          <h2>
            About <span className="gradient-text">Me</span>
          </h2>
          <p>A little introduction about my journey and passion.</p>
        </motion.div>

        <div className="about-grid">
          <motion.div
            className="about-content"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3>
              Turning ideas into <span className="gradient-text">digital experiences.</span>
            </h3>

            <p>
              Hello! I'm Auti Shravan Rajkumar, an Information Technology
              diploma student passionate about programming, technology,
              and building useful digital solutions.
            </p>

            <p>
              I enjoy exploring web development, learning new technologies,
              and working on practical projects that help me improve my
              technical and problem-solving skills.
            </p>

            <p>
              I have also completed a Full Stack with AI internship at
              Somayu Infotech, where I gained valuable learning experience.
            </p>

            <a href="#projects" className="about-link">
              Explore My Projects <FiArrowUpRight />
            </a>
          </motion.div>

          <motion.div
            className="about-highlights"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {highlights.map((item, index) => (
              <div className="about-card" key={index}>
                <div className="about-card-icon">{item.icon}</div>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
