
import { useState, useEffect } from 'react'
import { Sun, Moon, Menu, X } from 'lucide-react'

function Navbar() {
  const [theme, setTheme] = useState('dark')
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeLink, setActiveLink] = useState('home')

  // Apply selected theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  // Detect the section currently being viewed
  useEffect(() => {
    const updateActiveSection = () => {
      const sections = document.querySelectorAll('main section[id]')

      const navbarHeight = 76
      const scrollPosition = window.scrollY + navbarHeight + 120

      let currentSection = 'home'

      sections.forEach((section) => {
        if (section.offsetTop <= scrollPosition) {
          currentSection = section.id
        }
      })

      setActiveLink(currentSection)
    }

    updateActiveSection()

    window.addEventListener('scroll', updateActiveSection, {
      passive: true,
    })

    window.addEventListener('resize', updateActiveSection)

    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [])

  // Toggle light and dark themes
  const toggleTheme = () => {
    setTheme((current) =>
      current === 'dark' ? 'light' : 'dark'
    )
  }

  // Navigation links
  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Services', href: '#services' },
    { name: 'Education', href: '#education' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ]

  const handleNavigation = (id) => {
    setActiveLink(id)
    setMenuOpen(false)
  }

  return (
    <header className="navbar">
      <div className="navbar-container">

        <a
          href="#home"
          className="navbar-logo"
          onClick={() => handleNavigation('home')}
        >
          ALICE<span>.</span>
        </a>

        <nav
          className={`nav-links ${menuOpen ? 'active' : ''}`}
          aria-label="Main navigation"
        >
          {navLinks.map((link) => {
            const id = link.href.replace('#', '')

            return (
              <a
                key={link.name}
                href={link.href}
                className={activeLink === id ? 'active-link' : ''}
                aria-current={
                  activeLink === id ? 'location' : undefined
                }
                onClick={() => handleNavigation(id)}
              >
                {link.name}
              </a>
            )
          })}
        </nav>

        <div className="navbar-actions">

          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
          >
            {theme === 'dark'
              ? <Sun size={20} />
              : <Moon size={20} />
            }
          </button>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen((current) => !current)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

        </div>
      </div>
    </header>
  )
}

export default Navbar
