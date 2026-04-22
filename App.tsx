import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Features from './components/Features'
import Installation from './components/Installation'
import Usage from './components/Usage'
import ProjectStructure from './components/ProjectStructure'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Header />
      <Hero />
      <Features />
      <Installation />
      <Usage />
      <ProjectStructure />
      <Footer />
    </div>
  )
}

export default App
