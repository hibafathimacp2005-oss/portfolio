import { contact } from '../data/portfolio'
import './Contact.css'

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="contact-inner">
          <p className="eyebrow reveal">06 · Contact</p>
          <h2 className="contact-title reveal">Let's work together</h2>
          <p className="contact-text reveal">
            Open to full stack development and data analytics opportunities, collaborations, and
            campus innovation initiatives. Reach out directly by email or phone.
          </p>

          <div className="contact-actions reveal">
            <a className="btn btn-primary" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
            <a className="btn btn-secondary" href={`tel:${contact.phone}`}>
              {contact.phone}
            </a>
          </div>

          <p className="contact-location reveal">{contact.location}</p>
        </div>
      </div>
    </section>
  )
}
