import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { FiCheck } from 'react-icons/fi'
import '../styles/Demo.css'

export default function Demo() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    size: '1-50 Employees'
  })
  
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const newErrors = {}
    if (!formData.firstName.trim()) newErrors.firstName = 'First Name is required'
    if (!formData.lastName.trim()) newErrors.lastName = 'Last Name is required'
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1200)
  }

  return (
    <>
      <main className="demo-page">
        <div className="container">
        
        <div className="demo-card-container">
          {/* Left panel: Info */}
          <div className="demo-info-panel animate-fade-in">
            <div className="demo-info-header">
              <h1>
                See <span style={{ color: 'var(--color-primary)' }}>Elento</span> <br />in action.
              </h1>
              <p>
                Book a personalized 30-minute walkthrough with our product experts and see how we can streamline your workforce operations.
              </p>
            </div>

            <ul className="demo-bullet-list">
              <li className="demo-bullet-item">
                <FiCheck className="bullet-icon" />
                <span>Customized walkthrough of your specific use cases.</span>
              </li>
              <li className="demo-bullet-item">
                <FiCheck className="bullet-icon" />
                <span>Deep dive into our facial recognition & geo-fencing.</span>
              </li>
              <li className="demo-bullet-item">
                <FiCheck className="bullet-icon" />
                <span>Pricing and enterprise onboarding details.</span>
              </li>
              <li className="demo-bullet-item">
                <FiCheck className="bullet-icon" />
                <span>Zero commitment, just a conversation.</span>
              </li>
            </ul>

            <div className="demo-quote-box">
              <p>
                "Managing our remote and field teams has never been this transparent."
              </p>
              <span>— HR Director, Enterprise Logistics</span>
            </div>
          </div>

          {/* Right panel: Form */}
          <div className="demo-form-panel">
            {!submitted ? (
              <form onSubmit={handleSubmit}>
                <h2>Get Started</h2>
                <p className="form-subtitle">Fill out your details and we'll be in touch shortly.</p>
                
                <div className="demo-inputs-grid">
                  <div className="demo-row-two">
                    <div className="demo-field-group">
                      <label>First Name</label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        placeholder="John"
                        className="demo-field-input"
                      />
                      {errors.firstName && <span className="error-text" style={{ fontSize: '0.75rem', color: 'var(--color-rose)' }}>{errors.firstName}</span>}
                    </div>
                    <div className="demo-field-group">
                      <label>Last Name</label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        placeholder="Doe"
                        className="demo-field-input"
                      />
                      {errors.lastName && <span className="error-text" style={{ fontSize: '0.75rem', color: 'var(--color-rose)' }}>{errors.lastName}</span>}
                    </div>
                  </div>

                  <div className="demo-field-group">
                    <label>Work Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@company.com"
                      className="demo-field-input"
                    />
                    {errors.email && <span className="error-text" style={{ fontSize: '0.75rem', color: 'var(--color-rose)' }}>{errors.email}</span>}
                  </div>

                  <div className="demo-row-two">
                    <div className="demo-field-group">
                      <label>Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className="demo-field-input"
                      />
                      {errors.phone && <span className="error-text" style={{ fontSize: '0.75rem', color: 'var(--color-rose)' }}>{errors.phone}</span>}
                    </div>
                    
                    <div className="demo-field-group">
                      <label>Company Size</label>
                      <select
                        name="size"
                        value={formData.size}
                        onChange={handleChange}
                        className="demo-field-select"
                      >
                        <option value="1-50 Employees">1-50 Employees</option>
                        <option value="51-200 Employees">51-200 Employees</option>
                        <option value="201-500 Employees">201-500 Employees</option>
                        <option value="501+ Employees">501+ Employees</option>
                      </select>
                    </div>
                  </div>

                  <button type="submit" className="demo-btn-submit" disabled={loading}>
                    {loading ? 'Processing...' : 'Schedule Demo'}
                  </button>

                  <p className="demo-disclaimer">
                    By submitting, you agree to our{' '}
                    <Link to="/terms" style={{ color: 'var(--color-primary)', fontWeight: '600' }}>Terms of Service</Link>{' '}
                    and{' '}
                    <Link to="/privacy" style={{ color: 'var(--color-primary)', fontWeight: '600' }}>Privacy Policy</Link>.
                  </p>
                </div>
              </form>
            ) : (
              <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                <div style={{ width: '4rem', height: '4rem', borderRadius: '50%', background: 'var(--color-primary-light)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', margin: '0 auto 1.5rem auto' }}>
                  <FiCheck />
                </div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.75rem', color: '#0f172a' }}>Demo Request Received!</h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                  Thank you, <strong>{formData.firstName}</strong>. Our team will contact you at <strong>{formData.email}</strong> within 24 hours to schedule your personalized walkthrough.
                </p>
                <button className="btn btn-secondary" onClick={() => setSubmitted(false)}>
                  Go Back
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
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
