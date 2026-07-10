import React from 'react'
import { Link } from 'react-router-dom'
import { FiZap, FiShield, FiGlobe, FiUsers } from 'react-icons/fi'
import '../styles/About.css'

export default function About() {
  const stats = [
    { number: '2024', label: 'Founded' },
    { number: '50,000+', label: 'Employees Managed' },
    { number: '99.99%', label: 'Uptime' },
    { number: '24/7', label: 'Support' }
  ]

  const values = [
    {
      icon: <FiZap />,
      title: 'Speed & Simplicity',
      desc: 'We build intuitive tools that require zero training, saving your team hours every week.'
    },
    {
      icon: <FiShield />,
      title: 'Uncompromising Security',
      desc: 'Your workforce data is critical. We build with enterprise-grade encryption from the ground up.'
    },
    {
      icon: <FiGlobe />,
      title: 'Built for Scale',
      desc: 'From a single office in Hyderabad to nationwide field deployments, our architecture scales with you.'
    },
    {
      icon: <FiUsers />,
      title: 'People First',
      desc: 'Technology should empower people, not complicate their jobs. We design for the end-user.'
    }
  ]

  return (
    <>
      <main className="about-page">
      {/* Hero Section */}
      <section className="about-hero animate-fade-in">
        <span className="about-subtitle">ABOUT US</span>
        <h1>
          We are rethinking how modern <span style={{ color: 'var(--color-primary)' }}>workforces operate.</span>
        </h1>
        <p>
          Elento started with a simple observation: managing attendance, leaves, and workforce shouldn't require jumping between three different outdated systems. We built a unified platform to bring clarity to people operations.
        </p>
      </section>

      {/* Stats Divider Row */}
      <section className="about-stats-row animate-fade-in">
        <div className="container">
          <div className="about-stats-grid">
            {stats.map((stat, idx) => (
              <div key={idx} className="about-stat-item">
                <span className="about-stat-number">{stat.number}</span>
                <span className="about-stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="values-sec">
        <div className="container">
          <div className="values-title-box">
            <h2>Our Core Values</h2>
          </div>

          <div className="values-list-grid">
            {values.map((val, idx) => (
              <div key={idx} className="value-item-box">
                <div className="value-circle-icon">{val.icon}</div>
                <div className="value-texts">
                  <h3>{val.title}</h3>
                  <p>{val.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      </main>

      {/* Bottom CTA Block */}
      <section className="cta-sec">
        <div className="container">
          <div className="cta-container">
            <div className="cta-info">
              <h2>Ready to transform your HR operations?</h2>
              <p>Start your 14-day free trial. No credit card required.</p>
            </div>
            <div className="cta-actions">
              <Link to="/login" className="cta-btn-invite">
                Request Invite
              </Link>
              <Link to="/demo" className="cta-btn-demo">
                Book Demo
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
