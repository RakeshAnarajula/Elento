import React from 'react'
import { Link } from 'react-router-dom'
import { FiCheck, FiArrowRight } from 'react-icons/fi'
import '../styles/Home.css'

export default function Pricing() {
  return (
    <section id="pricing" className="section pricing-sec">
      <div className="container">
        <div className="sec-header">
          <span className="sec-subtitle">Plans & Pricing</span>
          <h2 className="sec-title">Simple, transparent pricing</h2>
          <p className="sec-desc">
            Find the right fit for your business. Start with a 14-day free trial.
          </p>
        </div>

        <div className="pricing-grid">
          {/* Card 1: Starter */}
          <div className="pricing-card">
            <h3>Starter</h3>
            <p>Core features to get started</p>
            <div className="pricing-price">
              ₹29 <span>/ employee / month</span>
            </div>
            <ul className="pricing-features">
              <li className="pricing-feature">
                <FiCheck style={{ color: 'var(--color-primary)' }} />
                <span>Up to 25 employees</span>
              </li>
              <li className="pricing-feature">
                <FiCheck style={{ color: 'var(--color-primary)' }} />
                <span>Facial & GPS Check-in</span>
              </li>
              <li className="pricing-feature">
                <FiCheck style={{ color: 'var(--color-primary)' }} />
                <span>Basic Role-Based Access</span>
              </li>
              <li className="pricing-feature">
                <FiCheck style={{ color: 'var(--color-primary)' }} />
                <span>Leave & Expense Mgmt</span>
              </li>
              <li className="pricing-feature">
                <FiCheck style={{ color: 'var(--color-primary)' }} />
                <span>Basic Analytics</span>
              </li>
              <li className="pricing-feature">
                <FiCheck style={{ color: 'var(--color-primary)' }} />
                <span>SSO & Email Support</span>
              </li>
            </ul>
            <Link to="/demo" className="btn btn-secondary">
              Start Free Trial
            </Link>
          </div>

          {/* Card 2: Grower */}
          <div className="pricing-card popular">
            <span className="popular-badge">Most Popular</span>
            <h3>Grower</h3>
            <p>Everything in Starter + advanced tools</p>
            <div className="pricing-price">
              ₹59 <span>/ employee / month</span>
            </div>
            <ul className="pricing-features">
              <li className="pricing-feature">
                <FiCheck style={{ color: 'var(--color-primary)' }} />
                <span>Unlimited employees</span>
              </li>
              <li className="pricing-feature">
                <FiCheck style={{ color: 'var(--color-primary)' }} />
                <span>Shift & Overtime Management</span>
              </li>
              <li className="pricing-feature">
                <FiCheck style={{ color: 'var(--color-primary)' }} />
                <span>Field Visit & Task Tracking</span>
              </li>
              <li className="pricing-feature">
                <FiCheck style={{ color: 'var(--color-primary)' }} />
                <span>Helpdesk Management</span>
              </li>
              <li className="pricing-feature">
                <FiCheck style={{ color: 'var(--color-primary)' }} />
                <span>Advanced Analytics & Reports</span>
              </li>
              <li className="pricing-feature">
                <FiCheck style={{ color: 'var(--color-primary)' }} />
                <span>Priority WhatsApp Support</span>
              </li>
            </ul>
            <Link to="/demo" className="btn btn-primary glow-effect">
              Book Grower Demo <FiArrowRight />
            </Link>
          </div>

          {/* Card 3: Enterprise */}
          <div className="pricing-card">
            <h3>Enterprise</h3>
            <p>Everything in Grower + enterprise controls</p>
            <div className="pricing-price">
              Custom <span>/ annual</span>
            </div>
            <ul className="pricing-features">
              <li className="pricing-feature">
                <FiCheck style={{ color: 'var(--color-primary)' }} />
                <span>Fully Custom Roles & Reports</span>
              </li>
              <li className="pricing-feature">
                <FiCheck style={{ color: 'var(--color-primary)' }} />
                <span>On-Premise Deployment</span>
              </li>
              <li className="pricing-feature">
                <FiCheck style={{ color: 'var(--color-primary)' }} />
                <span>Custom Compliance Setup</span>
              </li>
              <li className="pricing-feature">
                <FiCheck style={{ color: 'var(--color-primary)' }} />
                <span>Dedicated Success Manager</span>
              </li>
              <li className="pricing-feature">
                <FiCheck style={{ color: 'var(--color-primary)' }} />
                <span>24/7 Phone Support & SLA</span>
              </li>
            </ul>
            <Link to="/demo" className="btn btn-secondary">
              Contact Sales
            </Link>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: '3.5rem' }}>
          <Link to="/compare-pricing" className="btn btn-secondary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem', borderRadius: '9999px' }}>
            Compare All Features & Plans <FiArrowRight />
          </Link>
        </div>
      </div>
    </section>
  )
}
