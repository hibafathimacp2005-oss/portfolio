import { profile } from '../data/portfolio'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          © {year} {profile.name}
        </p>
        <p className="footer-built">Built with React</p>
      </div>
    </footer>
  )
}
