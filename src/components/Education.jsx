import { education } from '../data/portfolio'
import SectionHeading from './SectionHeading'
import './Education.css'

export default function Education() {
  return (
    <section id="education" className="section education">
      <div className="container">
        <SectionHeading number="05" title="Education" />

        <div className="education-list">
          {education.map((edu) => (
            <div className="education-card card reveal" key={edu.degree}>
              <div className="education-top">
                <h3 className="education-degree">{edu.degree}</h3>
                <span className="education-period">{edu.period}</span>
              </div>
              <p className="education-institution">{edu.institution}</p>

              {edu.details?.length > 0 && (
                <div className="education-details">
                  <span className="education-details-label">Core Coursework</span>
                  <div className="education-tags">
                    {edu.details.map((detail) => (
                      <span className="tag" key={detail}>
                        {detail}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
