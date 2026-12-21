import Hero from './sections/hero'
import Navbar from './components/navbar'
import About from './sections/about'
import Skills from './sections/skills'
import Projects from './sections/project'
import Education from './sections/education'
import Contact from './sections/contact'

function App() {
  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <Navbar />
      <Hero />
      <About />
      <Education />
      <Skills />
      <Projects />
      <Contact />

    </main>
  )
}

export default App
