import React from 'react'
import '../styles/Home.css'

export default function Testimonials() {
  const reviews = [
    {
      name: 'Rajesh Kumar',
      role: 'Operations Head, Metro Retail Chain',
      initials: 'RK',
      text: '"The facial recognition attendance is a game-changer for our floor staff. We no longer worry about proxy attendance across our 12 locations."'
    },
    {
      name: 'Sneha Reddy',
      role: 'HR Manager, TechPulse Solutions',
      initials: 'SR',
      text: '"Switching to Elento simplified our complex workforce management. The interface is so intuitive that our employees needed zero training."'
    },
    {
      name: 'Amit Sharma',
      role: 'Project Lead, BuildRight Construction',
      initials: 'AS',
      text: '"Geo-tagged attendance helped us manage on-site workers effectively. It\'s truly built for the diverse Indian workforce."'
    }
  ]

  return (
    <section className="section testimonials-sec">
      <div className="container">
        
        <div className="sec-header" style={{ marginBottom: '4rem' }}>
          <span className="sec-subtitle" style={{ color: 'var(--color-primary)' }}>Success Stories</span>
          <h2 className="sec-title">Trusted by every Workforce.</h2>
          <p className="sec-desc" style={{ color: 'var(--color-dark-text-muted)' }}>
            Read how Elento drives operational clarity for remote and on-site teams.
          </p>
        </div>

        {/* Bihar Case Study Card */}
        <div className="case-study-card animate-fade-in">
          <div className="case-study-info">
            <span className="popular-badge" style={{ position: 'static', display: 'inline-block', marginBottom: '1rem', background: 'rgba(13, 148, 136, 0.2)', color: 'var(--color-primary)' }}>Case Study</span>
            <h3>Ensuring Education: Bihar School Case Study</h3>
            <p>
              Elento was selected to digitize and manage the daily attendance and workforce operations for government schools across Bihar. Our platform smoothly processes thousands of facial recognition check-ins daily, proving our infrastructure is built for massive, reliable scale.
            </p>
          </div>
          <div className="case-study-stats">
            <div className="case-stat-num">100K+</div>
            <div style={{ fontSize: '1rem', fontWeight: '700', color: 'white' }}>Daily Active Scans</div>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-dark-text-muted)', margin: 0 }}>
              Enabled offline attendance verification sync and geo-stamped checks for remote teachers across Bihar districts.
            </p>
          </div>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="testimonials-grid">
          {reviews.map((rev, idx) => (
            <div key={idx} className="testimonial-card">
              <p className="quote-text">{rev.text}</p>
              
              <div className="author-info">
                <div className="author-avatar">{rev.initials}</div>
                <div className="author-details">
                  <span className="author-name">{rev.name}</span>
                  <span className="author-role">{rev.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
