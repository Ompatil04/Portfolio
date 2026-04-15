import '../styles/hero.css'
import '../styles/sections.css'

export default function Hero() {
  return (
    <section className="hero fade-in" id="home">
      <h1>Om Nitin Patil</h1>
      <h2>Full Stack Software Engineer</h2>

      <p>
        Master’s student in Computer Science at Syracuse University with hands-on
        experience building scalable enterprise and cloud-based systems using
        .NET, React, and modern DevOps practices.
      </p>

      <div className="buttons">
        <a href="#projects" className="btn-primary">View Projects</a>
        <a href="/src/assets/resume/Om_Nitin_Patil_Resume.pdf" target="_blank" className="btn-outline">
          View Resume
        </a>
      </div>
    </section>
  )
}
