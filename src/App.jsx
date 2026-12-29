
import Navbar from './components/Navbar'

import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Services from './sections/Services'
import Education from './sections/Education'
import Experience from './sections/Experience'
import Contact from './sections/Contact'
import Footer from './sections/Footer'

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Services />
        <Education />
        <Experience />
        <Contact />
      </main>

      <Footer />
    </>
  )
}

export default App
