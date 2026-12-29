
import { motion } from 'framer-motion'

function Skills() {
  const skillCategories = [
    {
      title: 'Frontend Development',
      skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Vite', 'Material UI'],
    },
    {
      title: 'Backend Development',
      skills: ['Node.js', 'Express.js', 'REST APIs'],
    },
    {
      title: 'Databases & Storage',
      skills: ['MySQL', 'Firebase', 'Firestore', 'Cloudinary'],
    },
    {
      title: 'Tools & Technologies',
      skills: ['Git', 'GitHub', 'VS Code', 'npm'],
    },
  ]

  return (
    <section id="skills" className="section skills-section">
      <div className="container">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-subtitle">WHAT I WORK WITH</p>

          <h2 className="section-title">
            My <span className="gold-text">Technical Skills</span>
          </h2>

          <p className="skills-description">
            Technologies and tools I use to design, develop,
            and build modern software applications.
          </p>

          <div className="skills-grid">
            {skillCategories.map((category, index) => (
              <motion.div
                className="skill-card"
                key={category.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <h3>{category.title}</h3>

                <div className="skill-list">
                  {category.skills.map((skill) => (
                    <span className="skill-item" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

        </motion.div>
      </div>
    </section>
  )
}

export default Skills
