
import { ArrowUp, Mail } from 'lucide-react'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              ISHIMWE <span>ALICE</span>
            </a>

            <p>Full-Stack Software Developer</p>
            <p className="footer-location">Based in Rwanda</p>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#services">Services</a>
            <a href="#education">Education</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-contact">
            <h4>Connect With Me</h4>

            <a href="mailto:ishalice143@gmail.com">
              <Mail size={16} />
              ishalice143@gmail.com
            </a>

            <a
              href="https://github.com/aliceishimwe"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="footer-github">GH</span>
              GitHub Profile
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {currentYear} ISHIMWE ALICE. All rights reserved.
          </p>

          <a href="#home" className="back-to-top">
            Back to Top <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
