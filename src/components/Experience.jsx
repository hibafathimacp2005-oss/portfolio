import { experience, leadership } from '../data/portfolio'
import SectionHeading from './SectionHeading'
import './Experience.css'

function TimelineItem({ item, index }) {
  return (
    <li className="timeline-item reveal" style={{ transitionDelay: `${index * 70}ms` }}>
      <div className="timeline-marker" aria-hidden="true">
        <span className="timeline-dot" />
        <span className="timeline-track" />
      </div>

      <div className="timeline-content">
        <div className="timeline-top">
          <h4 className="timeline-role">{item.role}</h4>
          <span className="timeline-period">{item.period}</span>
        </div>
        {item.org && <p className="timeline-org">{item.org}</p>}
        <ul className="timeline-points">
          {item.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
    </li>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <SectionHeading number="03" title="Experience" />

        <div className="experience-group">
          <p className="experience-group-label reveal">Work Experience</p>
          <ul className="timeline">
            {experience.map((item, i) => (
              <TimelineItem item={item} index={i} key={item.role} />
            ))}
          </ul>
        </div>

        <div className="experience-group">
          <p className="experience-group-label reveal">Leadership Experience</p>
          <ul className="timeline">
            {leadership.map((item, i) => (
              <TimelineItem item={item} index={i} key={item.role + item.period} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
