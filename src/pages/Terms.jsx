import React from 'react'
import '../styles/Legal.css'

export default function Terms() {
  const clientResponsibilities = [
    'Obtain all necessary consents from your employees prior to utilizing features such as Facial Recognition check-ins or GPS Live Tracking.',
    'Ensure that all data inputted into the system is accurate and up-to-date.',
    'Maintain the confidentiality of administrative credentials and strictly assign Role-Based Access permissions to authorized personnel only.',
    'Use the platform in compliance with all applicable local, state, and national labor laws and data protection regulations.'
  ]

  return (
    <main className="legal-page">
      <div className="container">
        <article className="legal-card animate-fade-in">
          <h1>Terms & Conditions</h1>
          <p className="updated">Last Updated: May 2026</p>
          <div className="legal-content">
            <section>
              <h2>1. Acceptance of Terms</h2>
              <p>These Terms and Conditions constitute a legally binding agreement made between you, whether personally or on behalf of an entity, and Elento, concerning your access to and use of the Elento platform. By accessing the platform, you agree that you have read, understood, and agree to be bound by all of these Terms and Conditions.</p>
            </section>
            
            <section>
              <h2>2. Description of Service</h2>
              <p>Elento provides a cloud-based Human Resources Management System designed to facilitate employee management, attendance tracking, shift scheduling, leave management, and workforce analytics. We are a software provider and do not act as an employer, HR consultant, or compliance advisor.</p>
            </section>

            <section>
              <h2>3. Client Responsibilities</h2>
              <p>As an Employer using our platform, you agree to:</p>
              <ul>
                {clientResponsibilities.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </section>

            <section>
              <h2>4. Personal, Sensitive & Tracking Data Consent</h2>
              <p>As an Employer utilizing our platform to manage workforce operations, you will process employee information including personal data, financial records, biometric data, and location tracking. You are legally obligated to obtain explicit, documented consent from your employees prior to processing this data on our platform.</p>
              <div style={{ background: 'rgba(99, 102, 241, 0.05)', borderLeft: '4px solid var(--color-primary)', padding: '1.5rem', borderRadius: '0.5rem', margin: '1rem 0' }}>
                <p style={{ fontStyle: 'italic', margin: 0 }}>
                  "I hereby confirm that the collection, processing, and tracking of the employee's data have been conducted with informed, explicit, and voluntary consent in accordance with applicable data protection laws."
                </p>
              </div>
              <p>Elento acts strictly as a Data Processor providing the secure software infrastructure. We assume no liability for the Employer's failure to capture, document, or maintain mandatory legal consent.</p>
            </section>

            <section>
              <h2>5. Subscriptions and Payments</h2>
              <p>Access to premium features requires a paid subscription. Pricing is based on the selected tier and the number of active employees. Fees are billed in advance on a monthly or annual basis.</p>
            </section>

            <section>
              <h2>6. Limitation of Liability</h2>
              <p>In no event shall Elento, its directors, employees, or agents be liable for direct, indirect, consequential, exemplary, incidental, special, or punitive damages arising from your use of the platform.</p>
            </section>
          </div>
        </article>
      </div>
    </main>
  )
}
