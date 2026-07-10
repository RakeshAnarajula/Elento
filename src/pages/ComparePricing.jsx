import React from 'react'
import { Link } from 'react-router-dom'
import { FiCheck, FiX, FiArrowRight } from 'react-icons/fi'
import '../styles/ComparePricing.css'

export default function ComparePricing() {
  const comparisonData = {
    attendance: [
      { feature: 'GPS & Facial Check-in', starter: 'Yes', grower: 'Yes', enterprise: 'Yes' },
      { feature: 'Geo-fencing Boundaries', starter: 'Basic (1 location)', grower: 'Unlimited', enterprise: 'Custom Locations' },
      { feature: 'Shift Scheduling & Planner', starter: 'No', grower: 'Yes', enterprise: 'Yes' },
      { feature: 'Overtime & Grace Calculations', starter: 'No', grower: 'Yes', enterprise: 'Yes' },
      { feature: 'Liveness Detection', starter: 'No', grower: 'Yes', enterprise: 'Yes' }
    ],
    management: [
      { feature: 'Leave & Expense Submissions', starter: 'Yes', grower: 'Yes', enterprise: 'Yes' },
      { feature: 'Field Visit & Route Tracking', starter: 'No', grower: 'Yes', enterprise: 'Yes' },
      { feature: 'Task Assignment Board', starter: 'No', grower: 'Yes', enterprise: 'Yes' },
      { feature: 'HR Policies & Documents Hub', starter: 'Basic', grower: 'Advanced', enterprise: 'Custom Workflows' },
      { feature: 'Workflow Approval Routing', starter: 'Manager Sync', grower: 'Hierarchical', enterprise: 'Fully Custom' }
    ],
    security: [
      { feature: 'Tally / Accounting Export', starter: 'Yes (Excel/CSV)', grower: 'Yes (Tally API)', enterprise: 'Custom APIs' },
      { feature: 'SSO & Identity Providers', starter: 'Basic', grower: 'Yes', enterprise: 'Custom SAML' },
      { feature: 'Hosting Deployment', starter: 'Shared Cloud', grower: 'Dedicated Cloud', enterprise: 'On-Premise / Private' },
      { feature: 'Dedicated Account Manager', starter: 'No', grower: 'No', enterprise: 'Yes' },
      { feature: 'Support Channels', starter: 'Email', grower: 'Priority WhatsApp & Email', enterprise: '24/7 Phone + SLA' }
    ]
  }

  const renderValue = (val) => {
    if (val === 'Yes') {
      return <FiCheck className="check-icon" />
    } else if (val === 'No') {
      return <FiX className="cross-icon" />
    }
    return <span>{val}</span>
  }

  return (
    <>
      <main className="compare-page">
        <div className="container">
        
        <section className="compare-hero animate-fade-in">
          <h1>See exactly what you get!</h1>
          <p>
            Find the perfect plan for your workforce. From basic attendance to enterprise-grade compliance, we scale with you.
          </p>
        </section>

        <div className="table-wrapper">
          <table className="compare-table">
            <thead>
              <tr>
                <th style={{ width: '40%' }}>Features</th>
                <th style={{ width: '20%' }}>
                  <div className="plan-header">
                    <h3>Starter</h3>
                    <span className="price">Free / 14 Days</span>
                  </div>
                </th>
                <th style={{ width: '20%' }}>
                  <div className="plan-header">
                    <h3>Grower</h3>
                    <span className="price">Custom Monthly</span>
                  </div>
                </th>
                <th style={{ width: '20%' }}>
                  <div className="plan-header">
                    <h3>Enterprise</h3>
                    <span className="price">Custom Annual</span>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {/* Category 1 */}
              <tr>
                <td colSpan="4" className="category-row">Core Attendance</td>
              </tr>
              {comparisonData.attendance.map((row, idx) => (
                <tr key={idx}>
                  <td>{row.feature}</td>
                  <td>{renderValue(row.starter)}</td>
                  <td>{renderValue(row.grower)}</td>
                  <td>{renderValue(row.enterprise)}</td>
                </tr>
              ))}

              {/* Category 2 */}
              <tr>
                <td colSpan="4" className="category-row">Workforce Management</td>
              </tr>
              {comparisonData.management.map((row, idx) => (
                <tr key={idx}>
                  <td>{row.feature}</td>
                  <td>{renderValue(row.starter)}</td>
                  <td>{renderValue(row.grower)}</td>
                  <td>{renderValue(row.enterprise)}</td>
                </tr>
              ))}

              {/* Category 3 */}
              <tr>
                <td colSpan="4" className="category-row">Security & Support</td>
              </tr>
              {comparisonData.security.map((row, idx) => (
                <tr key={idx}>
                  <td>{row.feature}</td>
                  <td>{renderValue(row.starter)}</td>
                  <td>{renderValue(row.grower)}</td>
                  <td>{renderValue(row.enterprise)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>

      {/* CTA */}
      <section className="cta-sec" style={{ marginTop: '4rem' }}>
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
