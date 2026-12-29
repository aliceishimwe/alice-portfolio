
import { motion } from 'framer-motion'
import {
  BriefcaseBusiness,
  Code2,
  Database,
  Laptop,
} from 'lucide-react'

function Experience() {

const experiences = [
  {
    icon: BriefcaseBusiness,
    type: 'INTERNSHIP',
    title: 'Software Development Intern',
    organization: 'Technika Co',
    description:
      'Participated in different software development projects, gaining practical experience in designing, developing, and improving applications.',
    responsibilities: [
      'Contributed to different software development projects, including FamilyBondingApp.',
      'Worked on application interfaces and functionality.',
      'Participated in debugging, testing, and improving application features.',
      'Developed practical problem-solving and teamwork skills.',
    ],
  },
  {
    icon: BriefcaseBusiness,
    type: 'INTERNSHIP',
    title: 'Intern',
    organization: 'eShuri',
    description:
      'Gained practical workplace experience and developed professional and technical skills through internship activities.',
    responsibilities: [
      'Participated in assigned internship activities and tasks.',
      'Applied technical knowledge to practical work.',
      'Strengthened problem-solving and collaboration skills.',
    ],
  },
  {
    icon: BriefcaseBusiness,
    type: 'INTERNSHIP',
    title: 'Intern',
    organization: 'ICP_Rwanda',
    description:
      'Gained professional experience through practical internship activities and exposure to a working environment.',
    responsibilities: [
      'Participated in assigned tasks and activities.',
      'Developed practical workplace skills.',
      'Strengthened communication, teamwork, and problem-solving abilities.',
    ],
  },
  {
    icon: Code2,
    type: 'PRACTICAL EXPERIENCE',
    title: 'Full-Stack Software Development',
    organization: 'Personal & Practical Projects',
    description:
      'Developing practical software solutions to strengthen my technical skills and solve real-world problems.',
    responsibilities: [
      'Building responsive web applications using React and JavaScript.',
      'Developing backend functionality and REST APIs.',
      'Working with MySQL and Firebase databases.',
      'Using Git and GitHub for version control.',
    ],
  },
]


  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-subtitle">MY PROFESSIONAL JOURNEY</p>

          <h2 className="section-title">
            Experience & <span className="gold-text">Practical Work</span>
          </h2>

          <p className="experience-description">
            My experience comes from internship opportunities and
            hands-on software development projects where I apply
            my technical knowledge to build practical digital solutions.
          </p>

          <div className="experience-list">
            {experiences.map((experience, index) => {
              const Icon = experience.icon

              return (
                <motion.div
                  className="experience-card"
                  key={experience.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                >
                  <div className="experience-icon">
                    <Icon size={27} />
                  </div>

                  <div className="experience-content">
                    <span className="experience-type">
                      {experience.type}
                    </span>

                    <h3>{experience.title}</h3>

                    <h4>{experience.organization}</h4>

                    <p className="experience-summary">
                      {experience.description}
                    </p>

                    <ul>
                      {experience.responsibilities.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience
