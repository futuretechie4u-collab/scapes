import React from 'react'
import { Link } from 'react-router-dom'
import {
  Code2,
  Smartphone,
  Cloud,
  Palette,
  Brain,
  Database,
  Shield,
  LineChart,
  Zap,
  Globe,
  Cpu,
  Layers,
  ArrowRight,
  CheckCircle2
} from 'lucide-react'
import './Services.css'

const Services = () => {
  const services = [
    {
      icon: Code2,
      title: 'Web Development',
      tagline: 'Modern, scalable web applications',
      description: 'We build high-performance web applications using cutting-edge technologies like React, Next.js, and Node.js. Our solutions are optimized for speed, SEO, and user experience.',
      features: [
        'React & Next.js Development',
        'Progressive Web Apps (PWA)',
        'Server-Side Rendering (SSR)',
        'API Development & Integration',
        'E-commerce Solutions',
        'Performance Optimization'
      ],
      technologies: ['React', 'Next.js', 'Node.js', 'TypeScript', 'GraphQL', 'REST APIs'],
      metrics: [
        { label: 'Avg. Load Time', value: '<1s' },
        { label: 'Performance Score', value: '95+' },
        { label: 'Projects Delivered', value: '80+' }
      ]
    },
    {
      icon: Smartphone,
      title: 'Mobile App Development',
      tagline: 'Native & cross-platform solutions',
      description: 'Create stunning mobile experiences for iOS and Android. We specialize in React Native and Flutter for cross-platform development, as well as native Swift and Kotlin.',
      features: [
        'React Native Development',
        'Flutter Applications',
        'Native iOS (Swift)',
        'Native Android (Kotlin)',
        'App Store Optimization',
        'Push Notifications & Analytics'
      ],
      technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase', 'Redux'],
      metrics: [
        { label: 'App Store Rating', value: '4.8+' },
        { label: 'Downloads', value: '2M+' },
        { label: 'Active Users', value: '500K+' }
      ]
    },
    {
      icon: Cloud,
      title: 'Cloud & DevOps',
      tagline: 'Scalable infrastructure & automation',
      description: 'Build and deploy scalable cloud infrastructure with automated CI/CD pipelines. We work with AWS, Azure, and GCP to create resilient, cost-effective solutions.',
      features: [
        'Cloud Architecture Design',
        'CI/CD Pipeline Setup',
        'Kubernetes & Docker',
        'Microservices Architecture',
        'Infrastructure as Code',
        'Monitoring & Logging'
      ],
      technologies: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Terraform'],
      metrics: [
        { label: 'Uptime', value: '99.9%' },
        { label: 'Deploy Time', value: '<5min' },
        { label: 'Cost Savings', value: '40%' }
      ]
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      tagline: 'Beautiful, user-centric experiences',
      description: 'Design interfaces that users love. Our design process combines user research, prototyping, and testing to create intuitive, accessible, and visually stunning products.',
      features: [
        'User Research & Testing',
        'Wireframing & Prototyping',
        'Design Systems',
        'Accessibility (WCAG 2.1)',
        'Motion Design',
        'Brand Identity'
      ],
      technologies: ['Figma', 'Adobe XD', 'Sketch', 'Framer', 'Principle', 'After Effects'],
      metrics: [
        { label: 'User Satisfaction', value: '96%' },
        { label: 'Conversion Lift', value: '+45%' },
        { label: 'Design Projects', value: '120+' }
      ]
    },
    {
      icon: Brain,
      title: 'AI & Machine Learning',
      tagline: 'Intelligent solutions powered by AI',
      description: 'Leverage the power of artificial intelligence and machine learning to automate processes, gain insights, and create intelligent applications.',
      features: [
        'Natural Language Processing',
        'Computer Vision',
        'Predictive Analytics',
        'Recommendation Systems',
        'Chatbots & Virtual Assistants',
        'Model Training & Deployment'
      ],
      technologies: ['TensorFlow', 'PyTorch', 'OpenAI', 'Hugging Face', 'scikit-learn', 'Python'],
      metrics: [
        { label: 'Model Accuracy', value: '94%' },
        { label: 'Processing Speed', value: '<100ms' },
        { label: 'AI Projects', value: '35+' }
      ]
    },
    {
      icon: Database,
      title: 'Data Engineering',
      tagline: 'Transform data into insights',
      description: 'Build robust data pipelines and warehouses to collect, process, and analyze large-scale data. Turn raw data into actionable business intelligence.',
      features: [
        'Data Pipeline Development',
        'ETL/ELT Processes',
        'Data Warehousing',
        'Real-time Analytics',
        'Business Intelligence',
        'Data Visualization'
      ],
      technologies: ['Apache Spark', 'Airflow', 'Snowflake', 'BigQuery', 'Tableau', 'Power BI'],
      metrics: [
        { label: 'Data Processed', value: '10TB+' },
        { label: 'Query Speed', value: '<2s' },
        { label: 'Dashboards', value: '200+' }
      ]
    }
  ]

  return (
    <div className="services-page">
      {/* Hero Section */}
      <section className="services-hero hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-20"></div>
        <div className="container services-hero-content">
          <div className="services-hero-badge">
            <Layers size={16} />
            Comprehensive Digital Solutions
          </div>

          <h1 className="services-hero-title animate-fade-in-up delay-100">
            Engineering Excellence
            <br />
            <span className="gradient-text">Across Every Service</span>
          </h1>

          <p className="services-hero-subtitle animate-fade-in-up delay-200">
            From concept to deployment, we deliver world-class solutions backed by cutting-edge technology and engineering best practices.
          </p>

          <div className="services-hero-features animate-fade-in-up delay-300">
            <div className="card hero-feature-card hover-lift">
              <Globe className="hero-feature-icon" />
              <div className="hero-feature-label">Global Reach</div>
            </div>
            <div className="card hero-feature-card hover-lift">
              <Cpu className="hero-feature-icon" />
              <div className="hero-feature-label">Advanced Tech</div>
            </div>
            <div className="card hero-feature-card hover-lift">
              <Shield className="hero-feature-icon" />
              <div className="hero-feature-label">Secure & Reliable</div>
            </div>
            <div className="card hero-feature-card hover-lift">
              <Zap className="hero-feature-icon" />
              <div className="hero-feature-label">Lightning Fast</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="services-listing">
        <div className="container">
          <div className="services-list">
            {services.map((service, index) => (
              <div key={index} className={`service-item ${index % 2 === 1 ? 'reverse' : ''}`}>
                {/* Service Info */}
                <div className="service-info">
                  <div className="service-header">
                    <div className="service-icon-wrapper">
                      <service.icon />
                    </div>
                    <div className="service-header-text">
                      <h2>{service.title}</h2>
                      <p className="service-tagline">{service.tagline}</p>
                    </div>
                  </div>

                  <p className="service-description">{service.description}</p>

                  {/* Features */}
                  <div className="mb-6">
                    <h3 className="service-section-title">Key Features</h3>
                    <div className="service-features-grid">
                      {service.features.map((feature, i) => (
                        <div key={i} className="service-feature-item">
                          <CheckCircle2 size={20} />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className="mb-6">
                    <h3 className="service-section-title">Technologies</h3>
                    <div className="service-technologies">
                      {service.technologies.map((tech, i) => (
                        <span key={i} className="tech-badge">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link to="/contact" className="btn btn-primary service-cta-btn">
                    Get Started
                    <ArrowRight size={20} />
                  </Link>
                </div>

                {/* Metrics Card */}
                <div className="service-metrics">
                  <div className="card metrics-card">
                    <h3 className="metrics-title">Performance Metrics</h3>
                    <div className="metrics-list">
                      {service.metrics.map((metric, i) => (
                        <div key={i} className="metric-item">
                          <div className="metric-header">
                            <span className="metric-label">{metric.label}</span>
                            <span className="metric-value gradient-text">{metric.value}</span>
                          </div>
                          <div className="metric-bar">
                            <div className="metric-bar-fill"></div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Visual Element */}
                    <div className="metrics-cta">
                      <div className="metrics-cta-header">
                        <div className="metrics-cta-icon">
                          <service.icon />
                        </div>
                        <div className="metrics-cta-text">
                          <div className="metrics-cta-title">Ready to start?</div>
                          <div className="metrics-cta-subtitle">Let's discuss your project</div>
                        </div>
                      </div>
                      <Link to="/contact" className="metrics-cta-link">
                        Schedule a consultation
                        <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section process-section">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="section-title">Our Process</h2>
            <p className="section-subtitle mx-auto">
              A proven methodology for delivering exceptional results
            </p>
          </div>

          <div className="process-grid">
            {[
              { step: '01', title: 'Discovery', description: 'Understanding your goals, challenges, and requirements' },
              { step: '02', title: 'Planning', description: 'Creating a detailed roadmap and technical architecture' },
              { step: '03', title: 'Development', description: 'Building your solution with agile methodology' },
              { step: '04', title: 'Launch', description: 'Deploying, testing, and optimizing for success' }
            ].map((phase, index) => (
              <div key={index} className="card card-hover process-card hover-lift">
                <div className="process-step gradient-text">{phase.step}</div>
                <h3 className="process-title">{phase.title}</h3>
                <p className="process-description">{phase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="services-cta-section">
        <div className="absolute inset-0 dot-pattern opacity-20"></div>
        <div className="container services-cta-content">
          <h2 className="services-cta-title">
            Let's Build Your Next Project
          </h2>
          <p className="services-cta-subtitle">
            Ready to transform your ideas into reality? Our team is here to help.
          </p>
          <div className="services-cta-buttons">
            <Link to="/contact" className="btn btn-white">
              Get Started Today
              <ArrowRight size={20} />
            </Link>
            <Link to="/case-studies" className="btn btn-outline-white">
              View Our Work
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Services