
import { motion } from "framer-motion";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { projects } from "../data/projects";

function Projects() {
  return (
    <section className="projects section reveal" id="projects">
      <div className="container">

        <motion.div
          className="projects-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-tag">MY RECENT WORK</span>

          <h2>
            Featured <span className="gradient-text">Projects</span>
          </h2>

          <p>
            Some of the projects I've explored, designed, and developed.
          </p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => {
            const ProjectIcon = project.icon;

            return (
              <motion.article
                className="project-card"
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                <div className="project-visual">
                  <div className="project-visual-glow"></div>

                  <span className="project-number">
                    {project.number}
                  </span>

                  <div className="project-main-icon">
                    <ProjectIcon />
                  </div>

                  <span className="project-status">
                    {project.status}
                  </span>
                </div>

                <div className="project-content">
                  <span className="project-category">
                    {project.category}
                  </span>

                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <div className="project-tech">
                    {project.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>

                  <div className="project-actions">
                    {project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View ${project.title} source code`}
                      >
                        <FiGithub /> Source Code
                      </a>
                    ) : (
                      <span className="project-link-disabled">
                        <FiGithub /> Link Coming Soon
                      </span>
                    )}

                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View ${project.title} live demo`}
                      >
                        Live Demo <FiArrowUpRight />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default Projects;
