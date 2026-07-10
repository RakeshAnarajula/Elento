import React from 'react'
import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'
import Hero from '../components/Hero'
import WhyUs from '../components/WhyUs'
import Features from '../components/Features'
import Pricing from '../components/Pricing'
import Testimonials from '../components/Testimonials'
import FAQ from '../components/FAQ'
import '../styles/Home.css'

export default function Home() {
  return (
    <main>
      <Hero />
      <WhyUs />
      <Features />
      <Pricing />
      <Testimonials />
      <FAQ />

      {/* Final Call to Action */}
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
    </main>
  )
}
