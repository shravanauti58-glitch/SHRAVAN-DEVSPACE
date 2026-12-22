
import { motion } from "framer-motion";
import { FiBriefcase, FiCalendar, FiAward } from "react-icons/fi";

function Experience() {
  return (
    <section className="experience section reveal" id="experience">
      <div className="container">

        <motion.div
          className="experience-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-tag">MY JOURNEY</span>
          <h2>
            Experience <span className="gradient-text">& Internship</span>
          </h2>
          <p>My professional learning and practical experience.</p>
        </motion.div>

        <div className="experience-timeline">

          <motion.div
            className="experience-card"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="timeline-dot"></div>

            <div className="experience-card-inner">

              <div className="experience-top">
                <div className="experience-icon">
                  <FiBriefcase />
                </div>

                <span className="experience-badge">
                  Internship Completed
                </span>
              </div>

              <h3>Full Stack with AI</h3>

              <h4>Somayu Infotech</h4>

              <div className="experience-meta">
                <span><FiCalendar /> 25 June – 25 August</span>
                <span><FiBriefcase /> Internship</span>
              </div>

              <p>
                Completed a Full Stack with AI internship at Somayu
                Infotech, gaining practical learning experience and
                exposure to application development concepts.
              </p>

              <div className="experience-achievements">
                <div>
                  <FiAward />
                  <span>Internship Completion Certificate</span>
                </div>

                <div>
                  <FiAward />
                  <span>Best Performance Certificate</span>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default Experience;
