
import { motion } from "framer-motion";
import { skillCategories } from "../data/skills";

function Skills() {
  return (
    <section className="skills section reveal" id="skills">
      <div className="container">
        <motion.div
          className="skills-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-tag">MY TECH STACK</span>
          <h2>
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p>Technologies and tools I use while building digital projects.</p>
        </motion.div>

        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <motion.div
              className="skill-category"
              key={category.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <h3>{category.title}</h3>

              <div className="skill-items">
                {category.skills.map((skill) => {
                  const Icon = skill.icon;

                  return (
                    <div className="skill-item" key={skill.name}>
                      <div className="skill-icon">
                        <Icon />
                      </div>
                      <span>{skill.name}</span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
