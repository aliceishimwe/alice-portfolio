
import { motion } from 'framer-motion'

function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-subtitle">GET TO KNOW ME</p>

          <h2 className="section-title">
            About <span className="gold-text">Me</span>
          </h2>

          <p className="about-description">
            I am ISHIMWE ALICE, a Full-Stack Software Developer
            based in Rwanda. I am passionate about developing
            modern, responsive, and user-focused applications.

            I enjoy transforming ideas into practical digital
            solutions, solving problems through technology,
            and continuously improving my development skills.
          </p>

          <div className="about-details">
            <div>
              <strong>Name:</strong> ISHIMWE ALICE
            </div>

            <div>
              <strong>Location:</strong> Rwanda
            </div>

            <div>
              <strong>Profession:</strong> Full-Stack Software Developer
            </div>

            <div>
              <strong>GitHub:</strong>{' '}
              <a
                href="https://github.com/aliceishimwe"
                target="_blank"
                rel="noopener noreferrer"
              >
                aliceishimwe ↗
              </a>
            </div>
          </div>

        </motion.div>

      </div>
    </section>
  )
}

export default About
