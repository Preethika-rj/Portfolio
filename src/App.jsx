import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Certifications from './components/Certifications'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-surface-950 font-sans text-zinc-300 antialiased">
      <Navbar />
      <main>
        <Hero />
        <div className="space-y-24 pb-4">
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Certifications />
          <Education />
        </div>
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
