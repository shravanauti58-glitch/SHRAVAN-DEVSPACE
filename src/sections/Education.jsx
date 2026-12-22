
import { motion } from "framer-motion";
import { FiBookOpen, FiCalendar, FiMapPin, FiAward } from "react-icons/fi";

function Education() {
  return (
    <section className="education section reveal" id="education">
      <div className="container">

        <motion.div
          className="education-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-tag">ACADEMIC BACKGROUND</span>

          <h2>
            My <span className="gradient-text">Education</span>
          </h2>

          <p>My academic journey and learning foundation.</p>
        </motion.div>

        <div className="education-wrapper">

          <motion.div
            className="education-card"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="education-card-top">

              <div className="education-icon">
                <FiBookOpen />
              </div>

              <span className="education-status">
                Currently Pursuing
              </span>

            </div>

            <span className="education-level">
              DIPLOMA PROGRAM
            </span>

            <h3>Diploma in Information Technology</h3>

            <h4>Samarth Polytechnic, Belhe</h4>

            <div className="education-details">

              <div>
                <FiCalendar />
                <span>2024 – 2027</span>
              </div>

              <div>
                <FiMapPin />
                <span>Belhe, Maharashtra, India</span>
              </div>

            </div>

            <p className="education-description">
              Currently pursuing a Diploma in Information Technology,
              developing foundational knowledge of programming,
              software development, databases, and computer systems.
            </p>

            <div className="education-focus">
              <h5>Academic Focus</h5>

              <div className="education-tags">
                <span>Programming</span>
                <span>Web Development</span>
                <span>Database Management</span>
                <span>Computer Networks</span>
                <span>Software Development</span>
              </div>
            </div>

            <div className="education-footer">
              <FiAward />
              <span>Expected Graduation: 2027</span>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default Education;
