import React from 'react'
import { Users, Target, Zap, Award, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import './About.css'

const About = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero hero-gradient">
        <div className="grid-pattern opacity-20 absolute inset-0"></div>
        <div className="container relative z-10">
          <div className="about-hero-badge animate-fade-in-up delay-100">
            <Users size={16} />
            <span>About Us</span>
          </div>
          <h1 className="about-hero-title animate-fade-in-up delay-200">
            Architecting the <br />
            <span className="gradient-text">Digital Future</span>
          </h1>
          <p className="about-hero-subtitle animate-fade-in-up delay-300">
            CODESCAPE is an engineering-first technology partner. We combine technical excellence with creative innovation to build digital ecosystems that scale.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section mission-section">
        <div className="container">
          <div className="mission-grid">
            <div className="mission-content">
              <h2 className="section-title">Our Mission</h2>
              <p className="mission-text">
                To empower businesses with robust, high-performance technology that drives growth. We believe that true innovation happens at the intersection of rigorous engineering and intuitive design.
              </p>
              <div className="mission-stats">
                <div className="stat-item">
                  <span className="stat-number">5+</span>
                  <span className="stat-label">Years Experience</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">150+</span>
                  <span className="stat-label">Projects Shipped</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">50+</span>
                  <span className="stat-label">Engineers</span>
                </div>
              </div>
            </div>
            <div className="mission-visual">
              <div className="visual-card main-card">
                <Target size={48} className="text-primary-400" />
                <h3>Precision</h3>
                <p>Pixel-perfect execution</p>
              </div>
              <div className="visual-card float-card">
                <Zap size={32} className="text-accent-400" />
                <h3>Speed</h3>
              </div>
              <div className="visual-card float-card-2">
                <Award size={32} className="text-primary-400" />
                <h3>Quality</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section values-section bg-dark-900">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="section-title">Core Values</h2>
            <p className="section-subtitle mx-auto">The principles that guide our engineering culture</p>
          </div>

          <div className="values-grid">
            {[
              {
                icon: Target,
                title: "Engineering Excellence",
                desc: "We don't just write code; we architect solutions. Clean, maintainable, and scalable code is our standard."
              },
              {
                icon: Zap,
                title: "Innovation First",
                desc: "We stay ahead of the curve, constantly exploring new technologies to give our clients a competitive edge."
              },
              {
                icon: Users,
                title: "Client Partnership",
                desc: "We work as an extension of your team, aligning our technical strategy with your business goals."
              },
              {
                icon: Award,
                title: "Quality Obsession",
                desc: "From the first line of code to the final pixel, we maintain rigorous quality standards."
              }
            ].map((value, index) => (
              <div key={index} className="card card-hover value-card hover-lift">
                <div className="value-icon-wrapper">
                  <value.icon size={24} />
                </div>
                <h3>{value.title}</h3>
                <p>{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section team-section">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="section-title">Meet the Architects</h2>
            <p className="section-subtitle mx-auto">
              The brilliant minds behind our engineering excellence
            </p>
          </div>

          <div className="team-grid">
            {[
              {
                name: 'Alex Rivera',
                role: 'Founder & CTO',
                bio: 'Ex-Google engineer with 15+ years in distributed systems.',
                linkedin: '#'
              },
              {
                name: 'Sarah Chen',
                role: 'Head of Product',
                bio: 'Product visionary who turned 3 startups into unicorns.',
                linkedin: '#'
              },
              {
                name: 'Marcus Johnson',
                role: 'Lead Architect',
                bio: 'Cloud native expert and open source contributor.',
                linkedin: '#'
              },
              {
                name: 'Elena Rodriguez',
                role: 'Design Director',
                bio: 'Award-winning designer obsessed with user experience.',
                linkedin: '#'
              }
            ].map((member, index) => (
              <div key={index} className="card card-hover team-card hover-lift">
                <div className="team-avatar">
                  {/* Placeholder for avatar image */}
                  <span className="text-4xl">{member.name.charAt(0)}</span>
                </div>
                <h3 className="team-name">{member.name}</h3>
                <p className="team-role">{member.role}</p>
                <p className="team-bio">{member.bio}</p>
                <a href={member.linkedin} className="team-linkedin" aria-label={`${member.name} LinkedIn`}>
                  <span>LinkedIn Profile</span>
                  <ArrowRight size={16} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team CTA */}
      <section className="section team-cta-section">
        <div className="container text-center">
          <h2 className="section-title">Join the Architects</h2>
          <p className="section-subtitle mx-auto mb-8">
            We are always looking for talented engineers and designers to join our mission.
          </p>
          <Link to="/careers" className="btn btn-primary">
            View Open Positions <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  )
}

export default About