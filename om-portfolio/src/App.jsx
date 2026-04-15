import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'

function App() {

  useEffect(() => {
    const faders = document.querySelectorAll('.fade-in')

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show')
        }
      })
    }, { threshold: 0.2 })

    faders.forEach(el => observer.observe(el))
  }, [])

  return (
    <>
      <Navbar />
      <Hero />
      {/* Education, Experience, Projects next */}
    </>
  )
}

export default App
