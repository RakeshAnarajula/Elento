import React from 'react'
import { 
  FiBriefcase, 
  FiShoppingBag, 
  FiPlus, 
  FiTool, 
  FiTruck, 
  FiHome, 
  FiShield, 
  FiActivity, 
  FiSliders
} from 'react-icons/fi'
import '../styles/WhyUs.css'

export default function WhyUs() {
  const industries = [
    { 
      id: 'corporate', 
      label: 'Corporate Offices', 
      icon: <FiBriefcase /> 
    },
    { 
      id: 'retail', 
      label: 'Retail & Showrooms', 
      icon: <FiShoppingBag /> 
    },
    { 
      id: 'healthcare', 
      label: 'Healthcare & Clinics', 
      icon: <FiPlus /> 
    },
    { 
      id: 'construction', 
      label: 'Construction & Sites', 
      icon: <FiTool /> 
    },
    { 
      id: 'logistics', 
      label: 'Logistics & Field', 
      icon: <FiTruck /> 
    },
    { 
      id: 'government', 
      label: 'Government Institutions', 
      icon: <FiHome /> 
    }
  ]

  const featureCards = [
    {
      title: 'Built for Massive Scale',
      desc: 'Process millions of data points effortlessly. From facial check-ins to complex shift calculations, our infrastructure guarantees 99.97% uptime.',
      icon: <FiActivity />
    },
    {
      title: 'Automated Compliance',
      desc: 'Stay audit-ready with built-in data trails, geo-fenced logs, and automated leave policy enforcement across all your branches.',
      icon: <FiShield />
    },
    {
      title: 'Tailored Workflows',
      desc: 'Every workforce is unique. Customize role-based access, approval hierarchies, and dynamic shift policies to match your exact structure.',
      icon: <FiSliders />
    }
  ]

  return (
    <section id="whyus" className="why-us-sec">
      {/* Background Grid Pattern */}
      <div className="why-us-grid-pattern"></div>
      
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        
        {/* Section Header */}
        <div className="why-us-header">
          <span className="why-us-tagline">WHY US?</span>
          <h2>
            Designed for every desk, and <br className="br-desktop" />
            every field. <span className="highlight-teal">One App for All</span>
          </h2>
          <p className="why-us-subtitle">
            From glass-walled offices to high-traffic retail floors and remote construction sites—<br className="br-desktop" />
            Elento handles the complexity of every environment.
          </p>
        </div>

        {/* 6 Industry categories */}
        <div className="industry-grid">
          {industries.map((ind) => (
            <div key={ind.id} className="industry-item">
              <div className="industry-icon-box">
                {ind.icon}
              </div>
              <span className="industry-label">{ind.label}</span>
            </div>
          ))}
        </div>

        {/* 3 Value proposition cards */}
        <div className="value-cards-grid">
          {featureCards.map((card, idx) => (
            <div key={idx} className="value-prop-card">
              <div className="value-card-icon-circle">
                {card.icon}
              </div>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
