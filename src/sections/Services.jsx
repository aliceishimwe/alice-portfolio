
import { motion } from 'framer-motion'
import {
  Code2,
  Monitor,
  Server,
  Database,
  Smartphone,
  Wrench,
} from 'lucide-react'

function Services() {
  const services = [
    {
      icon: Code2,
      title: 'Full-Stack Development',
      description:
        'Building complete web applications with modern frontend and backend technologies.',
    },
    {
      icon: Monitor,
      title: 'Frontend Development',
      description:
        'Creating attractive, responsive, and user-friendly interfaces for websites and applications.',
    },
    {
      icon: Server,
      title: 'Backend Development',
      description:
        'Developing server-side functionality, REST APIs, and application logic.',
    },
    {
      icon: Database,
      title: 'Database Management',
      description:
        'Designing and managing databases to store, organize, and protect application data.',
    },
    {
      icon: Smartphone,
      title: 'Responsive Web Design',
      description:
        'Making websites and applications work smoothly across desktops, tablets, and mobile devices.',
    },
    {
      icon: Wrench,
      title: 'Website Maintenance',
      description:
        'Improving existing websites through updates, bug fixes, and performance improvements.',
    },
  ]

  return (
    <section id="services" className="section services-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-subtitle">HOW I CAN HELP</p>

          <h2 className="section-title">
            My <span className="gold-text">Services</span>
          </h2>

          <p className="services-description">
            I provide practical software development services focused
            on building reliable, modern, and user-friendly digital
            solutions.
          </p>

          <div className="services-grid">
            {services.map((service, index) => {
              const Icon = service.icon

              return (
                <motion.div
                  className="service-card"
                  key={service.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="service-icon">
                    <Icon size={28} />
                  </div>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Services
