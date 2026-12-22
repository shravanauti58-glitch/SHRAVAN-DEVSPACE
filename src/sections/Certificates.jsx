
import { motion } from "framer-motion";
import { FiAward, FiExternalLink } from "react-icons/fi";

const certificates = [
  {
    id: 1,
    title: "Internship Completion Certificate",
    organization: "Somayu Infotech",
    description:
      "Recognition of successfully completing the Full Stack with AI internship.",
    image: "/certificates/internship-completion.png",
    number: "01",
  },
  {
    id: 2,
    title: "Best Performance Certificate",
    organization: "Somayu Infotech",
    description:
      "Recognition received for performance during the internship.",
    image: "/certificates/best-performance.png",
    number: "02",
  },
];

function Certificates() {
  return (
    <section className="certificates section reveal" id="certificates">
      <div className="container">

        <motion.div
          className="certificates-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-tag">ACHIEVEMENTS</span>

          <h2>
            My <span className="gradient-text">Certificates</span>
          </h2>

          <p>Achievements and recognition from my learning journey.</p>
        </motion.div>

        <div className="certificates-grid">
          {certificates.map((certificate, index) => (
            <motion.article
              className="certificate-card"
              key={certificate.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <div className="certificate-preview">
                <img
                  src={certificate.image}
                  alt={certificate.title}
                />

                <div className="certificate-overlay">
                  <a
                    href={certificate.image}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${certificate.title}`}
                  >
                    <FiExternalLink />
                    View Certificate
                  </a>
                </div>

                <span className="certificate-number">
                  {certificate.number}
                </span>
              </div>

              <div className="certificate-content">
                <div className="certificate-icon">
                  <FiAward />
                </div>

                <div>
                  <h3>{certificate.title}</h3>
                  <span>{certificate.organization}</span>
                  <p>{certificate.description}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Certificates;
