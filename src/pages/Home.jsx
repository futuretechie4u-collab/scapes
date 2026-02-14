import React from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Code2,
  Rocket,
  Shield,
  Zap,
  CheckCircle2,
  Star,
  Play
} from 'lucide-react'
import './Home.css'
import { trackEvent } from '../utils/analytics'

const Home = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero-section hero-gradient">
        {/* Animated Background */}
        <div className="hero-background grid-pattern opacity-20"></div>
        <div className="hero-background">
          <div className="hero-blob-1"></div>
          <div className="hero-blob-2"></div>
        </div>

        <div className="container hero-content">
          {/* Status Badge */}
          <div className="hero-badge animate-fade-in-up delay-100">
            <span className="pulse-dot">
              <span className="pulse-dot-ping"></span>
              <span className="pulse-dot-core"></span>
            </span>
            Now accepting new projects for 2026
          </div>

          {/* Main Headline */}
          <h1 className="hero-title animate-fade-in-up delay-200">
            Where Creativity
            <br />
            <span className="gradient-text">Meets Technology</span>
          </h1>

          {/* Subtitle */}
          <p className="hero-subtitle animate-fade-in-up delay-300">
            Engineering-first technology partner delivering innovation, excellence, and reliability.
            <span className="highlight"> Your Success is our Mission.</span>
          </p>

          {/* CTA Buttons */}
          <div className="hero-buttons animate-fade-in-up delay-400">
            <Link to="/contact" className="btn btn-primary hover-lift" onClick={() => trackEvent('Hero', 'Click', 'Start Project')}>
              Start Your Project
              <ArrowRight size={20} />
            </Link>
            <Link to="/case-studies" className="btn btn-secondary hover-lift" onClick={() => trackEvent('Hero', 'Click', 'View Work')}>
              <Play size={20} />
              View Our Work
            </Link>
          </div>

          {/* Stats */}
          <div className="hero-stats animate-fade-in-up delay-500">
            <div className="hero-stat hover-lift">
              <div className="hero-stat-value gradient-text">150+</div>
              <div className="hero-stat-label">Projects Delivered</div>
            </div>
            <div className="hero-stat hover-lift">
              <div className="hero-stat-value gradient-text">98%</div>
              <div className="hero-stat-label">Client Satisfaction</div>
            </div>
            <div className="hero-stat hover-lift">
              <div className="hero-stat-value gradient-text">50+</div>
              <div className="hero-stat-label">Team Members</div>
            </div>
            <div className="hero-stat hover-lift">
              <div className="hero-stat-value gradient-text">15+</div>
              <div className="hero-stat-label">Countries Served</div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="scroll-indicator">
          <div className="scroll-indicator-box">
            <div className="scroll-indicator-dot"></div>
          </div>
        </div>
      </section>

      {/* Client Logos Marquee */}
      <section className="client-logos-section">
        <div className="container">
          <p className="client-logos-title">
            Trusted by Industry Leaders
          </p>
        </div>
        <div className="marquee-container">
          <div className="marquee">
            {[...Array(12)].map((_, i) => {
              const companies = ['ACME Corp', 'TechGlobal', 'Stark Ind', 'Wayne Ent', 'Cyberdyne', 'Massive Dynamic'];
              return (
                <div key={i} className="client-logo">
                  <span className="text-xl font-bold text-dark-400 font-display">{companies[i % companies.length]}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section values-section">
        <div className="container">
          <div className="values-header">
            <h2 className="section-title text-center">Why Choose CODESCAPE</h2>
            <p className="section-subtitle mx-auto text-center">
              Engineering excellence meets creative innovation
            </p>
          </div>

          <div className="values-grid">
            <div className="card card-hover value-card">
              <div className="value-icon primary">
                <Code2 />
              </div>
              <h3 className="value-title">Your Success is our Mission</h3>
              <p className="value-description">
                Built on solid technical foundations with best practices and scalable architecture.
              </p>
            </div>

            <div className="card card-hover value-card">
              <div className="value-icon accent">
                <Rocket />
              </div>
              <h3 className="value-title">Innovation Driven</h3>
              <p className="value-description">
                Cutting-edge solutions using the latest technologies and methodologies.
              </p>
            </div>

            <div className="card card-hover value-card">
              <div className="value-icon primary">
                <Shield />
              </div>
              <h3 className="value-title">Quality Assured</h3>
              <p className="value-description">
                Rigorous testing and quality control ensure flawless delivery every time.
              </p>
            </div>

            <div className="card card-hover value-card">
              <div className="value-icon accent">
                <Zap />
              </div>
              <h3 className="value-title">Lightning Fast</h3>
              <p className="value-description">
                Optimized performance and rapid deployment without compromising quality.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="section services-preview-section">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="section-title">Our Services</h2>
            <p className="section-subtitle mx-auto">
              Comprehensive solutions for your digital needs
            </p>
          </div>

          <div className="services-grid">
            {[
              {
                title: 'Web Development',
                description: 'Custom web applications built with React, Next.js, and modern frameworks.',
                features: ['Responsive Design', 'SEO Optimized', 'Performance Focused']
              },
              {
                title: 'Mobile Apps',
                description: 'Native and cross-platform mobile solutions for iOS and Android.',
                features: ['React Native', 'Flutter', 'Native iOS/Android']
              },
              {
                title: 'Cloud Solutions',
                description: 'Scalable cloud infrastructure and DevOps automation.',
                features: ['AWS/Azure/GCP', 'CI/CD Pipelines', 'Microservices']
              },
              {
                title: 'UI/UX Design',
                description: 'Beautiful, user-centric designs that convert and engage.',
                features: ['User Research', 'Prototyping', 'Design Systems']
              },
              {
                title: 'AI & ML',
                description: 'Intelligent solutions powered by machine learning and AI.',
                features: ['NLP', 'Computer Vision', 'Predictive Analytics']
              },
              {
                title: 'Consulting',
                description: 'Strategic technology consulting and digital transformation.',
                features: ['Architecture Review', 'Tech Stack Selection', 'Team Training']
              },
            ].map((service, index) => (
              <div key={index} className="card card-hover hover-lift">
                <h3 className="service-card-title">{service.title}</h3>
                <p className="service-card-description">{service.description}</p>
                <ul className="service-features">
                  {service.features.map((feature, i) => (
                    <li key={i} className="service-feature">
                      <CheckCircle2 size={16} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="services-cta">
            <Link to="/services" className="btn btn-primary">
              View All Services
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section testimonials-section">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="section-title">Client Success Stories</h2>
            <p className="section-subtitle mx-auto">
              Don't just take our word for it
            </p>
          </div>

          <div className="testimonials-grid">
            {/* Featured Video Testimonial */}
            <div className="card card-hover testimonial-video-card" style={{ gridColumn: '1 / -1', marginBottom: '2rem' }}>
              <div className="video-placeholder" style={{ height: '300px', background: 'var(--dark-800)', borderRadius: 'var(--radius-lg)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
                <div className="absolute inset-0 bg-dark-900/50"></div>
                <Play size={64} className="text-primary-400 relative z-10 cursor-pointer hover:scale-110 transition-transform" />
                <p className="absolute bottom-4 left-4 text-white font-medium z-10">Success Story: TechMart Global</p>
              </div>
            </div>

            {[
              {
                name: 'Sarah Johnson',
                role: 'CEO, TechStart Inc',
                content: 'CODESCAPE transformed our vision into reality. Their engineering expertise and attention to detail is unmatched.',
                rating: 5,
                image: '👩‍💼'
              },
              {
                name: 'Michael Chen',
                role: 'CTO, DataFlow Systems',
                content: 'Working with CODESCAPE was a game-changer. They delivered a scalable solution that exceeded our expectations.',
                rating: 5,
                image: '👨‍💻'
              },
              {
                name: 'Emily Rodriguez',
                role: 'Founder, DesignHub',
                content: 'The team at CODESCAPE is incredibly talented. They brought our complex project to life with elegance and efficiency.',
                rating: 5,
                image: '👩‍🎨'
              },
            ].map((testimonial, index) => (
              <div key={index} className="card card-hover hover-lift">
                <div className="testimonial-rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={20} />
                  ))}
                </div>
                <p className="testimonial-content">"{testimonial.content}"</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">
                    {testimonial.image}
                  </div>
                  <div className="testimonial-info">
                    <div className="testimonial-name">{testimonial.name}</div>
                    <div className="testimonial-role">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section cta-section">
        <div className="cta-content dot-pattern opacity-20"></div>
        <div className="container cta-content">
          <h2 className="cta-title">
            Ready to Build Something Amazing?
          </h2>
          <p className="cta-subtitle">
            Let's turn your vision into reality. Get in touch with our team today.
          </p>
          <div className="cta-buttons">
            <Link to="/contact" className="btn btn-white">
              Start Your Project
              <ArrowRight size={20} />
            </Link>
            <Link to="/case-studies" className="btn btn-outline-white">
              View Case Studies
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home