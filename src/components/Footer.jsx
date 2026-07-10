import React from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { FiTwitter, FiInstagram, FiLinkedin, FiYoutube } from 'react-icons/fi'
import Logo from './Logo'
import '../styles/Footer.css'

export default function Footer() {
  const navigate = useNavigate()
  const location = useLocation()

  const handleNavClick = (sectionId) => {
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollToSection: sectionId } })
    } else {
      const element = document.getElementById(sectionId)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">

          {/* Logo & Info */}
          <div className="footer-info">
            <Link to="/" className="footer-logo">
              <img src="/Elento_logo.png" alt="Elento" style={{ height: '42px', display: 'block' }} />
            </Link>
            <p className="footer-desc">
              Unified HR operations for modern Indian enterprises. Attendance, Team and Workforce management — simplified.
            </p>
            <div className="footer-socials">
              <a href="https://twitter.com" className="social-link" aria-label="Twitter"><FiTwitter /></a>
              <a href="https://instagram.com" className="social-link" aria-label="Instagram"><FiInstagram /></a>
              <a href="https://linkedin.com" className="social-link" aria-label="LinkedIn"><FiLinkedin /></a>
              <a href="https://youtube.com" className="social-link" aria-label="YouTube"><FiYoutube /></a>
            </div>
          </div>

          {/* Column 1: Product */}
          <div className="footer-col">
            <h4>Product</h4>
            <ul className="footer-links">
              <li><button onClick={() => handleNavClick('features')} className="btn-link">Features</button></li>
              <li><button onClick={() => handleNavClick('pricing')} className="btn-link">Pricing</button></li>
              <li><a href="https://entrolabs.com" target="_blank" rel="noreferrer">Integrations</a></li>
              <li><a href="https://entrolabs.com" target="_blank" rel="noreferrer">API Docs</a></li>
              <li><a href="https://entrolabs.com" target="_blank" rel="noreferrer">Changelog</a></li>
            </ul>
          </div>

          {/* Column 2: Company */}
          <div className="footer-col">
            <h4>Company</h4>
            <ul className="footer-links">
              <li><Link to="/about">About</Link></li>
              <li><a href="https://entrolabs.com" target="_blank" rel="noreferrer">Blog</a></li>
              <li><a href="https://entrolabs.com" target="_blank" rel="noreferrer">Press</a></li>
              <li><a href="https://entrolabs.com" target="_blank" rel="noreferrer">Partners</a></li>
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div className="footer-col">
            <h4>Resources</h4>
            <ul className="footer-links">
              <li><a href="https://entrolabs.com" target="_blank" rel="noreferrer">Help Center</a></li>
              <li><a href="https://entrolabs.com" target="_blank" rel="noreferrer">Community</a></li>
              <li><a href="https://entrolabs.com" target="_blank" rel="noreferrer">Webinars</a></li>
              <li><a href="https://entrolabs.com" target="_blank" rel="noreferrer">Status</a></li>
            </ul>
          </div>

          {/* Column 4: Legal */}
          <div className="footer-col">
            <h4>Legal</h4>
            <ul className="footer-links">
              <li><Link to="/privacy">Privacy policy</Link></li>
              <li><Link to="/terms">Terms & Conditions</Link></li>
              <li><Link to="/privacy">Security</Link></li>
              <li><Link to="/privacy">GDPR</Link></li>
            </ul>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© 2026 Elento Private Limited. All rights reserved.</p>
          <p>Made with love and care in India 🇮🇳</p>
        </div>
      </div>
    </footer>
  )
}
