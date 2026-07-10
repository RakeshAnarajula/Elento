import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { FiChevronDown } from 'react-icons/fi'
import '../styles/Home.css'

export default function FAQ() {
  const faqData = [
    {
      question: 'How secure is my data?',
      answer: 'Your data security is our highest priority. Elento uses bank-grade encryption at rest and in transit. Facial biometric profiles are stored as encrypted hashes rather than raw images, ensuring compliance with strict privacy standards.'
    },
    {
      question: 'Do you support multi-location branches?',
      answer: 'Yes, absolutely. You can manage multiple branches, offices, or remote field sites from a single dashboard. Geofencing can be customized per branch so employees can only punch in from authorized locations.'
    },
    {
      question: 'Can we integrate with existing ERPs?',
      answer: 'Yes. Elento provides robust integration options for accounting software, custom payroll tools, and enterprise resource planners like Tally, SAP, and custom APIs to sync attendance and expense logs.'
    },
    {
      question: 'How long does onboarding take?',
      answer: 'For most teams, setup is immediate. You can import employees via CSV, set up your geofenced branches, and have team members scanning in within minutes. Our support team is also available to help with configurations.'
    }
  ]

  const [openIndex, setOpenIndex] = useState(null)

  const toggleFAQ = (index) => {
    if (openIndex === index) {
      setOpenIndex(null)
    } else {
      setOpenIndex(index)
    }
  }

  return (
    <section id="faq" className="section faq-sec" style={{ background: '#ffffff' }}>
      <div className="container">
        
        <div className="sec-header" style={{ marginBottom: '3.5rem' }}>
          <span className="sec-subtitle">FAQ</span>
          <h2 className="sec-title" style={{ fontSize: '2.5rem', fontWeight: 800 }}>Frequently asked questions</h2>
          <p className="sec-desc" style={{ color: 'var(--color-text-muted)', marginTop: '0.5rem' }}>
            Everything you need to know about Elento
          </p>
        </div>

        <div className="faq-list">
          {faqData.map((item, index) => (
            <div key={index} className={`faq-item ${openIndex === index ? 'open' : ''}`} style={{ marginBottom: '0.75rem' }}>
              <button 
                className="faq-question" 
                onClick={() => toggleFAQ(index)}
                style={{ 
                  background: '#f8fafc', 
                  borderRadius: openIndex === index ? '0.75rem 0.75rem 0 0' : '0.75rem',
                  borderBottom: openIndex === index ? '1px solid var(--color-border)' : 'none',
                  padding: '1.25rem 1.75rem'
                }}
              >
                <span style={{ fontSize: '1rem', fontWeight: 700, color: '#0f172a' }}>{item.question}</span>
                <FiChevronDown className="faq-icon" style={{ color: '#64748b' }} />
              </button>
              <div className="faq-answer" style={{ background: '#ffffff', borderRadius: '0 0 0.75rem 0.75rem' }}>
                <p style={{ padding: '1.25rem 1.75rem', margin: 0, color: 'var(--color-text-muted)', fontSize: '0.925rem', lineHeight: '1.6' }}>
                  {item.answer}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Still have questions block */}
        <div className="faq-still-box">
          <h4>Still have questions?</h4>
          <p>Can't find the answer you're looking for? Our team is here to help.</p>
          <Link to="/demo" className="faq-support-link">
            Contact Support
          </Link>
        </div>

      </div>
    </section>
  )
}
