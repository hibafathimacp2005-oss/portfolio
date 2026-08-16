import { profile } from '../data/portfolio'
import './Hero.css'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-inner">
        <p className="eyebrow reveal">Portfolio</p>

        <h1 className="hero-name reveal">{profile.name}</h1>

        <h2 className="hero-title reveal">{profile.title}</h2>

        <p className="hero-tagline reveal">{profile.tagline}</p>

        <div className="hero-actions reveal">
          <a href="#projects" className="btn btn-primary">
            View Projects
          </a>
          <a href="#contact" className="btn btn-secondary">
            Contact Me
          </a>
        </div>

        <div className="hero-meta reveal">
          <span>{profile.location}</span>
          <span className="hero-meta-sep" aria-hidden="true">
            /
          </span>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <span className="hero-meta-sep" aria-hidden="true">
            /
          </span>
          <a href={`tel:${profile.phone}`}>{profile.phone}</a>
        </div>
      </div>
    </section>
  )
}
