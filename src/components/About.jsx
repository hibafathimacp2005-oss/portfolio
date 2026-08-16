import { about } from '../data/portfolio'
import SectionHeading from './SectionHeading'
import './About.css'

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <SectionHeading number="01" title="About" />

        <div className="about-grid">
          <p className="about-summary reveal">{about.summary}</p>

          <ul className="about-facts reveal">
            {about.highlights.map((item) => (
              <li key={item.label}>
                <span className="about-fact-label">{item.label}</span>
                <span className="about-fact-value">{item.value}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
