import { skills } from '../data/portfolio'
import SectionHeading from './SectionHeading'
import './Skills.css'

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <SectionHeading number="02" title="Skills" />

        <div className="skills-grid">
          {skills.map((group, i) => (
            <div className="skills-card card reveal" key={group.category} style={{ transitionDelay: `${i * 60}ms` }}>
              <h3 className="skills-card-title">{group.category}</h3>
              <div className="skills-tags">
                {group.items.map((item) => (
                  <span className="tag" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
