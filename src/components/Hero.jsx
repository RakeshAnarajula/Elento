import React from 'react'
import { Link } from 'react-router-dom'
import { FiArrowRight, FiCheck } from 'react-icons/fi'
import '../styles/Home.css'

export default function Hero() {
  return (
    <section className="hero-sec">
      <div className="container">
        
        <div className="hero-content animate-fade-in">
          {/* Top Pill Badge */}
          <div className="hero-pill">
            Powering more than 2 lakh face scans a day
          </div>

          {/* Heading */}
          <h1 style={{ fontSize: '3.85rem', fontWeight: 850, letterSpacing: '-0.02em', color: '#0f172a', lineHeight: 1.15 }}>
            Unified HRMS for <br />
            <span style={{ color: 'var(--color-primary)' }}>Modern Workforces.</span>
          </h1>

          {/* Description */}
          <p className="hero-desc" style={{ marginTop: '1.5rem', marginBottom: '2rem' }}>
            Automate attendance, leaves, and workforce operations with precision for both deskless and office teams. Streamline performance tracking and compliance from a single dashboard.
          </p>

          {/* Three Checkmarks Row */}
          <div className="hero-features-list">
            <span className="hero-feature-item">
              <span className="check-circle-wrapper">
                <FiCheck className="feature-check-icon" />
              </span>
              Automated Compliance
            </span>
            <span className="hero-feature-item">
              <span className="check-circle-wrapper">
                <FiCheck className="feature-check-icon" />
              </span>
              Facial Recognition Check-in
            </span>
            <span className="hero-feature-item">
              <span className="check-circle-wrapper">
                <FiCheck className="feature-check-icon" />
              </span>
              5-Minutes Onboarding
            </span>
          </div>
          
          {/* Two CTA Buttons */}
          <div className="hero-actions" style={{ marginBottom: '5rem' }}>
            <a href="/login" className="btn hero-btn-invite">
              Request Invite <FiArrowRight style={{ marginLeft: '0.35rem' }} />
            </a>
            <Link to="/demo" className="btn hero-btn-demo">
              Book a Demo
            </Link>
          </div>
        </div>

        {/* HIGH FIDELITY MOCKUP IMAGE CONTAINERS WITHOUT EXTRA HEADER ELEMENTS */}
        <div className="hero-mockup-container animate-fade-in" style={{ animationDelay: '0.2s' }}>
          
          {/* 1. Desktop Browser Console Mockup (Only image, header removed) */}
          <div className="browser-mockup">
            <div className="browser-image-wrapper-full">
              <img 
                src="/dashboard-console.png" 
                alt="Elento Dashboard Console" 
                className="mockup-image-full" 
              />
            </div>
          </div>

          {/* 2. Left Floating Mobile Screen: Employee Dashboard */}
          <div className="floating-phone phone-left">
            <img 
              src="/employee-portal.png" 
              alt="Elento Employee Portal" 
              className="mockup-image-full" 
            />
          </div>

          {/* 3. Right Floating Mobile Screen: Facial Scan Check-in */}
          <div className="floating-phone phone-right">
            <img 
              src="/face-scan.png" 
              alt="Elento Face Scan Check-in" 
              className="mockup-image-full" 
            />
          </div>

        </div>

      </div>
    </section>
  )
}
