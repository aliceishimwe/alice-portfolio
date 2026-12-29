
import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { motion } from 'framer-motion'
import {
  Mail,
  MapPin,
  Send,
  CheckCircle,
  AlertCircle,
} from 'lucide-react'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const [isSending, setIsSending] = useState(false)
  const [status, setStatus] = useState({
    type: '',
    message: '',
  })

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    })

    setStatus({ type: '', message: '' })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    setIsSending(true)
    setStatus({ type: '', message: '' })

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      subject: formData.subject,
      message: formData.message,
    }

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        templateParams,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )

      setStatus({
        type: 'success',
        message: 'Message sent successfully! Thank you for contacting Alice Ishimwe.',
      })

      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      })
    } catch (error) {
      console.error('EmailJS error:', error)

      setStatus({
        type: 'error',
        message: 'Sorry, your message could not be sent. Please try again.',
      })
    } finally {
      setIsSending(false)
    }
  }

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-subtitle">LET'S CONNECT</p>

          <h2 className="section-title">
            Get In <span className="gold-text">Touch</span>
          </h2>

          <p className="contact-description">
            Have a project in mind, a job opportunity, or simply
            want to connect? I'd be happy to hear from you.
            Let's create something meaningful together.
          </p>

          <div className="contact-grid">
            <div className="contact-info">
              <h3>Let's Talk</h3>

              <p>
                I'm open to professional opportunities,
                collaborations, and interesting projects.
              </p>

              <a
                href="mailto:ishalice143@gmail.com"
                className="contact-info-item"
              >
                <div className="contact-icon">
                  <Mail size={22} />
                </div>
                <div>
                  <span>Email Me</span>
                  <strong>ishalice143@gmail.com</strong>
                </div>
              </a>

              <div className="contact-info-item">
                <div className="contact-icon">
                  <MapPin size={22} />
                </div>
                <div>
                  <span>Location</span>
                  <strong>Rwanda</strong>
                </div>
              </div>

              <a
                href="https://github.com/aliceishimwe"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-info-item"
              >
                <div className="contact-icon">
                  <span style={{ fontSize: '22px', fontWeight: 'bold' }}>
                    GH
                  </span>
                </div>
                <div>
                  <span>GitHub Profile</span>
                  <strong>aliceishimwe</strong>
                </div>
              </a>
            </div>

            <div className="contact-form-container">
              <h3>Send Me a Message</h3>

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="contact-form-row">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />

                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />

                <textarea
                  name="message"
                  placeholder="Write your message here..."
                  rows="6"
                  value={formData.message}
                  onChange={handleChange}
                  required
                />

                <button
                  type="submit"
                  className="btn-primary"
                  disabled={isSending}
                >
                  {isSending ? 'Sending...' : 'Send Message'}
                  <Send size={17} />
                </button>

                {status.message && (
                  <p
                    className="contact-notice"
                    style={{
                      color: status.type === 'success' ? '#22c55e' : '#ef4444',
                    }}
                    role="status"
                  >
                    {status.type === 'success' ? (
                      <CheckCircle size={17} />
                    ) : (
                      <AlertCircle size={17} />
                    )}
                    {status.message}
                  </p>
                )}
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
