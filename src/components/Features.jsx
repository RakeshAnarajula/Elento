import React from 'react'
import { FiCheckCircle, FiChevronDown } from 'react-icons/fi'
import '../styles/Features.css'

export default function Features() {
  return (
    <section id="features" className="features-sec">
      <div className="container">

        {/* Section Header */}
        <div className="features-header">
          <span className="features-tagline">FEATURES</span>
          <h2>
            The powerful kernel that runs <br />
            <span className="highlight-teal">your modern workforce.</span>
          </h2>
        </div>

        {/* Feature Rows */}
        <div className="features-rows-stack">

          {/* Row 1: Attendance */}
          <div className="features-row-container">
            {/* Left Column: Text Content */}
            <div className="features-info-col">
              <span className="features-module-badge">ATTENDANCE</span>
              <h3>Smart Attendance Management</h3>
              <p className="features-module-desc">
                Eliminate manual data consolidation. Real-time tracking and automated shift calculations streamline your entire workforce operations.
              </p>

              <ul className="features-bullet-list">
                <li>
                  <FiCheckCircle className="bullet-check-icon" />
                  <span>Biometric, facial recognition, and geo-fencing support.</span>
                </li>
                <li>
                  <FiCheckCircle className="bullet-check-icon" />
                  <span>Track and manage leave, attendance and holidays in real-time.</span>
                </li>
                <li>
                  <FiCheckCircle className="bullet-check-icon" />
                  <span>Automated timesheet generation and workflow sync for error-free reporting.</span>
                </li>
                <li>
                  <FiCheckCircle className="bullet-check-icon" />
                  <span>Seamless data export and integration with Tally for your finance team.</span>
                </li>
              </ul>

              <button className="btn-features-readmore" onClick={() => alert('Attendance features detailed information is available.')}>
                Read More <FiChevronDown />
              </button>
            </div>

            {/* Right Column: Phone Mockup Frame */}
            <div className="features-visual-col">
              <div className="features-phone-mockup">
                <div className="phone-notch"></div>
                <div className="phone-screen-container">
                  <img
                    src="/employee-portal.png"
                    alt="Elento Employee Portal Dashboard"
                    className="mockup-image-full"
                  />
                </div>
                <div className="phone-home-indicator"></div>
              </div>
            </div>
          </div>

          {/* Row 2: Face ID */}
          <div className="features-row-container reverse">
            {/* Left Column: Phone Mockup Frame */}
            <div className="features-visual-col">
              <div className="features-phone-mockup">
                <div className="phone-notch"></div>
                <div className="phone-screen-container">
                  <img
                    src="/face-scan.png"
                    alt="Elento Facial Scan Gateway"
                    className="mockup-image-full"
                  />
                </div>
                <div className="phone-home-indicator"></div>
              </div>
            </div>

            {/* Right Column: Text Content */}
            <div className="features-info-col">
              <span className="features-module-badge">FACE ID</span>
              <h3>Facial Recognition Check-in</h3>
              <p className="features-module-desc">
                Secure and contactless attendance with AI-powered facial recognition and real-time geo-location verification.
              </p>

              <ul className="features-bullet-list">
                <li>
                  <FiCheckCircle className="bullet-check-icon" />
                  <span>Liveness Detection – Prevents spoofing using advanced facial analysis.</span>
                </li>
                <li>
                  <FiCheckCircle className="bullet-check-icon" />
                  <span>Geo-fencing & Location Validation – Ensures authenticity at assigned sites.</span>
                </li>
                <li>
                  <FiCheckCircle className="bullet-check-icon" />
                  <span>Fast, accurate, and secure Facial Recognition-based Authentication.</span>
                </li>
                <li>
                  <FiCheckCircle className="bullet-check-icon" />
                  <span>Security Measures for Location Spoofing and Timestamp Tampering.</span>
                </li>
              </ul>

              <button className="btn-features-readmore" onClick={() => alert('Face ID scanning gateway integration details are available.')}>
                Read More <FiChevronDown />
              </button>
            </div>
          </div>

          {/* Row 3: Leaves & Expenses */}
          <div className="features-row-container">
            {/* Left Column: Text Content */}
            <div className="features-info-col">
              <span className="features-module-badge">LEAVES & EXPENSES</span>
              <h3>Streamlined Team Management</h3>
              <p className="features-module-desc">
                Empower your workforce to apply for leaves, manage workflows, and submit expense claims directly from their mobile devices.
              </p>

              <ul className="features-bullet-list">
                <li>
                  <FiCheckCircle className="bullet-check-icon" />
                  <span>Role-based leave approval workflows for managers.</span>
                </li>
                <li>
                  <FiCheckCircle className="bullet-check-icon" />
                  <span>Easy expense submission with direct receipt uploads.</span>
                </li>
                <li>
                  <FiCheckCircle className="bullet-check-icon" />
                  <span>Real-time tracking of leave balances and reimbursement claims.</span>
                </li>
                <li>
                  <FiCheckCircle className="bullet-check-icon" />
                  <span>Automated routing to reporting managers for quick action.</span>
                </li>
              </ul>

              <button className="btn-features-readmore" onClick={() => alert('Leave and expense management flow details are available.')}>
                Read More <FiChevronDown />
              </button>
            </div>

            {/* Right Column: Phone Mockup Frame */}
            <div className="features-visual-col">
              <div className="features-phone-mockup">
                <div className="phone-notch"></div>
                <div className="phone-screen-container">
                  <img
                    src="/teamManagement.png"
                    alt="Elento Team Requests Management"
                    className="mockup-image-full"
                  />
                </div>
                <div className="phone-home-indicator"></div>
              </div>
            </div>
          </div>

          {/* Row 4: Analytics */}
          <div className="features-row-container reverse">
            {/* Left Column: Browser Mockup Frame */}
            <div className="features-visual-col">
              <div className="features-browser-mockup">
                <img
                  src="/dashboard-console.png"
                  alt="Elento Administrative Analytics Dashboard"
                  className="mockup-image-full"
                />
              </div>
            </div>

            {/* Right Column: Text Content */}
            <div className="features-info-col">
              <span className="features-module-badge">ANALYTICS</span>
              <h3>Strategic Insights with Analytics</h3>
              <p className="features-module-desc">
                Track and analyze workforce data on a centralized dashboard. Use our suite of pre-built reports or create custom ones.
              </p>

              <ul className="features-bullet-list">
                <li>
                  <FiCheckCircle className="bullet-check-icon" />
                  <span>Hierarchical Dashboards – Insights at department, district, and field levels.</span>
                </li>
                <li>
                  <FiCheckCircle className="bullet-check-icon" />
                  <span>Daily Reports & Analytics – Automated summaries and trend visualizations.</span>
                </li>
                <li>
                  <FiCheckCircle className="bullet-check-icon" />
                  <span>Role-based Access Control – Custom views for staff, supervisors, and admins.</span>
                </li>
                <li>
                  <FiCheckCircle className="bullet-check-icon" />
                  <span>Branch-wise attendance and performance metrics with TAT tracking.</span>
                </li>
              </ul>

              <button className="btn-features-readmore" onClick={() => alert('Analytics dashboard reporting metrics are available.')}>
                Read More <FiChevronDown />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
