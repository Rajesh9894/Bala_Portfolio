import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { ResumeProvider } from './components/ResumeProvider'
import ThemeProvider from './components/ThemeProvider'

export default function App() {
  return (
    <ThemeProvider>
      <ResumeProvider>
      <div className="flex min-h-screen flex-col overflow-x-hidden">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>

        <Navbar />

        <main id="main" className="flex-1">
          <Hero />
          <About />
          <Experience />
          <Skills />
          <Education />
          <Contact />
        </main>

        <Footer />
      </div>
      </ResumeProvider>
    </ThemeProvider>
  )
}
