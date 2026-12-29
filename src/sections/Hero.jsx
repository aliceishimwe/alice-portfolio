
import { motion } from 'framer-motion'
import { useState } from 'react'

function Hero() {
  const [mousePosition, setMousePosition] = useState({
    x: 50,
    y: 50,
  })

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()

    setMousePosition({
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
    })
  }

  return (
    <section
      className="hero"
      id="home"
      onMouseMove={handleMouseMove}
      style={{
        '--mouse-x': `${mousePosition.x}%`,
        '--mouse-y': `${mousePosition.y}%`,
      }}
    >
      <div className="hero-grid" />
      <div className="hero-glow hero-glow-one" />
      <div className="hero-glow hero-glow-two" />

      <div className="hero-container container">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="hero-eyebrow">
            <span></span> FULL-STACK SOFTWARE DEVELOPER
          </p>

          <h1>
            Hello, I'm
            <br />
            <span className="gold-text">ISHIMWE ALICE.</span>
          </h1>

          <h2>
            Turning ideas into
            <span> digital experiences.</span>
          </h2>

          <p className="hero-description">
            I am a passionate Full-Stack Software Developer interested
            in building modern, scalable, responsive, and user-focused
            software applications. I enjoy solving real-world problems
            through technology.
          </p>

          <div className="hero-actions">
            <a href="#about" className="btn-primary">
              Explore My Work <span>↗</span>
            </a>

            <a href="#contact" className="btn-outline">
              Let's Connect
            </a>

            <a
              href="/documents/Alice-Ishimwe-CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              View CV ↗
            </a>

            <a
              href="/documents/Alice-Ishimwe-CV.pdf"
              download="Alice-Ishimwe-CV.pdf"
              className="btn-outline"
            >
              Download CV ↓
            </a>
          </div>

          <a
            href="https://github.com/aliceishimwe"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-github"
          >
            GitHub ↗
            <span>github.com/aliceishimwe</span>
          </a>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="hero-photo-frame">
            <div className="hero-photo-placeholder">
              <img
                src="/image/alice-profile.jpeg"
                alt="ISHIMWE ALICE - Full-Stack Software Developer"
              />
            </div>
          </div>

          <div className="hero-floating-card">
            <span className="status-dot"></span>
            Open to opportunities
          </div>
        </motion.div>
      </div>

      <a href="#about" className="hero-scroll">
        <span>SCROLL TO EXPLORE</span>
        <span>↓</span>
      </a>
    </section>
  )
}

export default Hero
