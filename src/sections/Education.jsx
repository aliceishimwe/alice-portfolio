
import { motion } from 'framer-motion'
import { GraduationCap, Award, FileText, ExternalLink, Download } from 'lucide-react'

function Education() {
  const documents = [
    {
      title: 'Cybersecurity Certificate',
      issuer: 'Certificate in Cybersecurity',
      file: '/documents/Cybersecurity-Certificate.pdf',
      type: 'Professional Certificate',
      download: true,
    },
    {
      title: 'IBM SkillsBuild',
      issuer: 'IBM SkillsBuild',
      file: '/documents/IBM-SkillsBuild.pdf',
      type: 'Professional Certificate',
      download: true,
    },
    {
      title: 'One Million Prompters',
      issuer: 'AI and Prompt Literacy',
      file: '/documents/One-Million-Prompters.pdf',
      type: 'Certificate of Completion',
      download: true,
    },
    {
      title: 'To Whom It May Concern',
      issuer: 'Professional Reference Letter',
      file: '/documents/Reference-Letter.pdf',
      type: 'Supporting Document',
      download: true,
    },
  ]

  return (
    <section id="education" className="section education-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-subtitle">MY ACADEMIC JOURNEY</p>

          <h2 className="section-title">
            Education & <span className="gold-text">Certifications</span>
          </h2>

          <p className="education-description">
            My academic background and professional certifications
            reflect my commitment to learning, technology, and
            continuous professional development.
          </p>

          <div className="education-card">
            <div className="education-icon">
              <GraduationCap size={32} />
            </div>

            <div className="education-info">
  <span className="education-label">HIGHEST QUALIFICATION</span>

  <h3>Advanced Diploma in Information Technology</h3>

  <p>RP Kigali College · Rwanda</p>

  <div className="certificate-actions">
    <a
      href="/documents/Diploma-A1.pdf"
      target="_blank"
      rel="noopener noreferrer"
      className="certificate-btn view-btn"
    >
      <ExternalLink size={16} />
      View Diploma
    </a>
  </div>
</div>
          </div>

          <div className="certifications-heading">
            <Award size={24} />
            <h3>Certificates & Documents</h3>
          </div>

          <div className="certifications-grid">
            {documents.map((document, index) => (
              <motion.div
                className="certificate-card"
                key={document.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="certificate-icon">
                  <FileText size={26} />
                </div>

                <div className="certificate-info">
                  <h4>{document.title}</h4>
                  <p>{document.issuer}</p>
                  <span>{document.type}</span>
                </div>

                <div className="certificate-actions">
                  <a
                    href={document.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="certificate-btn view-btn"
                  >
                    <ExternalLink size={16} />
                    View
                  </a>

                  {document.download && (
                    <a
                      href={document.file}
                      download
                      className="certificate-btn download-btn"
                    >
                      <Download size={16} />
                      Download
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Education
