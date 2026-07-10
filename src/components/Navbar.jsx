import React, { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { FiMenu, FiX } from 'react-icons/fi'
import Logo from './Logo'
import '../styles/Navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close menu when route changes
  useEffect(() => {
    setIsOpen(false)
  }, [location])

  const handleNavClick = (sectionId) => {
    setIsOpen(false)
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollToSection: sectionId } })
    } else {
      const element = document.getElementById(sectionId)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  // Handle cross-page scrolling from router state
  useEffect(() => {
    if (location.pathname === '/' && location.state?.scrollToSection) {
      const sectionId = location.state.scrollToSection
      window.history.replaceState({}, document.title)

      setTimeout(() => {
        const element = document.getElementById(sectionId)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' })
        }
      }, 100)
    }
  }, [location])

  return (
    // <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
    <nav
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
      style={{ padding: '0' }}
    >
      <div className="nav-container container">
        <Link to="/" className="nav-logo">
          <img src="/Elento_logo.png" alt="Elento" style={{ height: '70px', display: 'block', filter: 'brightness(0)' }} />
        </Link>

        <button className="nav-toggle" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Navigation">
          {isOpen ? <FiX /> : <FiMenu />}
        </button>

        <ul className={`nav-menu ${isOpen ? 'open' : ''}`}>
          <li className="nav-item">
            <button className="nav-link btn-link" onClick={() => handleNavClick('features')}>Features</button>
          </li>
          <li className="nav-item">
            <Link to="/about" className={`nav-link ${location.pathname === '/about' ? 'active-page' : ''}`}>About</Link>
          </li>
          <li className="nav-item">
            <button className="nav-link btn-link" onClick={() => handleNavClick('whyus')}>Why Us?</button>
          </li>
          <li className="nav-item">
            <button className="nav-link btn-link" onClick={() => handleNavClick('pricing')}>Pricing</button>
          </li>
          <li className="nav-item">
            <button className="nav-link btn-link" onClick={() => handleNavClick('faq')}>FAQ</button>
          </li>
          <li className="nav-item">
            <Link to="/demo" className={`nav-link ${location.pathname === '/demo' ? 'active-page' : ''}`}>Contact</Link>
          </li>

          <li className="nav-actions">
            <Link to="/login" className="btn-login">Sign In</Link>
            <Link to="/demo" className="btn nav-book-demo">Book Demo</Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}
