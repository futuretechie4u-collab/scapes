import React from 'react'
import { Link } from 'react-router-dom'
import { Briefcase, ExternalLink, ArrowRight, TrendingUp, Users, Award } from 'lucide-react'
import './CaseStudies.css'

const CaseStudies = () => {
    const caseStudies = [
        {
            title: 'E-Commerce Platform Redesign',
            client: 'TechMart Global',
            category: 'Web Development',
            description: 'Complete redesign and rebuild of a multi-million dollar e-commerce platform, resulting in 180% increase in conversions.',
            metrics: [
                { label: 'Conversion Rate', value: '+180%' },
                { label: 'Page Load Time', value: '-65%' },
                { label: 'Revenue Growth', value: '+$2.5M' }
            ],
            technologies: ['Next.js', 'Node.js', 'PostgreSQL', 'AWS'],
            image: '🛒'
        },
        {
            title: 'AI-Powered Analytics Dashboard',
            client: 'DataFlow Systems',
            category: 'AI & Data Engineering',
            description: 'Built an intelligent analytics platform processing 10TB+ of data daily with real-time insights and predictive analytics.',
            metrics: [
                { label: 'Data Processed', value: '10TB/day' },
                { label: 'Query Speed', value: '<1s' },
                { label: 'Cost Savings', value: '45%' }
            ],
            technologies: ['Python', 'TensorFlow', 'Apache Spark', 'BigQuery'],
            image: '📊'
        },
        {
            title: 'Mobile Banking App',
            client: 'FinTech Solutions',
            category: 'Mobile Development',
            description: 'Secure, user-friendly mobile banking application serving 500K+ active users with 99.9% uptime.',
            metrics: [
                { label: 'Active Users', value: '500K+' },
                { label: 'App Rating', value: '4.9/5' },
                { label: 'Uptime', value: '99.9%' }
            ],
            technologies: ['React Native', 'Node.js', 'MongoDB', 'Firebase'],
            image: '💳'
        },
        {
            title: 'Cloud Migration & DevOps',
            client: 'Enterprise Corp',
            category: 'Cloud & DevOps',
            description: 'Migrated legacy infrastructure to AWS with automated CI/CD, reducing deployment time from hours to minutes.',
            metrics: [
                { label: 'Deploy Time', value: '-95%' },
                { label: 'Infrastructure Cost', value: '-40%' },
                { label: 'Uptime', value: '99.99%' }
            ],
            technologies: ['AWS', 'Docker', 'Kubernetes', 'Terraform'],
            image: '☁️'
        },
        {
            title: 'Healthcare Portal',
            client: 'MediCare Plus',
            category: 'Web Development',
            description: 'HIPAA-compliant patient portal with telemedicine capabilities, serving 100K+ patients.',
            metrics: [
                { label: 'Patients Served', value: '100K+' },
                { label: 'Appointments', value: '50K/month' },
                { label: 'Satisfaction', value: '96%' }
            ],
            technologies: ['React', 'Node.js', 'PostgreSQL', 'WebRTC'],
            image: '🏥'
        },
        {
            title: 'Marketing Automation Platform',
            client: 'GrowthHub',
            category: 'SaaS Development',
            description: 'Built a comprehensive marketing automation platform with email campaigns, analytics, and CRM integration.',
            metrics: [
                { label: 'Email Sent', value: '10M/month' },
                { label: 'Customers', value: '5K+' },
                { label: 'ROI', value: '+350%' }
            ],
            technologies: ['Vue.js', 'Python', 'Redis', 'PostgreSQL'],
            image: '📧'
        }
    ]

    return (
        <div className="case-studies-page">
            {/* Hero Section */}
            <section className="case-studies-hero hero-gradient">
                <div className="grid-pattern opacity-20 absolute inset-0"></div>
                <div className="container relative z-10 text-center">
                    <div className="case-hero-badge">
                        <Briefcase size={16} />
                        Portfolio & Success Stories
                    </div>

                    <h1 className="case-hero-title">
                        Real Results,
                        <br />
                        <span className="gradient-text">Real Impact</span>
                    </h1>

                    <p className="case-hero-subtitle">
                        Explore our portfolio of successful projects and see how we've helped businesses transform their digital presence.
                    </p>

                    <div className="case-stats">
                        {[
                            { icon: TrendingUp, value: '150+', label: 'Projects' },
                            { icon: Users, value: '100+', label: 'Clients' },
                            { icon: Award, value: '25+', label: 'Awards' }
                        ].map((stat, index) => (
                            <div key={index} className="case-stat-item">
                                <stat.icon className="case-stat-icon" />
                                <div className="case-stat-value gradient-text">{stat.value}</div>
                                <div className="case-stat-label">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Case Studies Grid */}
            <section className="section bg-dark-900">
                <div className="container">
                    <div className="case-studies-grid">
                        {caseStudies.map((study, index) => (
                            <div key={index} className="card card-hover case-study-card">
                                {/* Image Placeholder */}
                                <div className="case-study-image">
                                    {study.image}
                                </div>

                                {/* Category */}
                                <div className="case-study-category">
                                    {study.category}
                                </div>

                                {/* Title & Client */}
                                <h3 className="case-study-title">
                                    {study.title}
                                </h3>
                                <p className="case-study-client">{study.client}</p>

                                {/* Description */}
                                <p className="case-study-desc">{study.description}</p>

                                {/* Metrics */}
                                <div className="case-study-metrics">
                                    {study.metrics.map((metric, i) => (
                                        <div key={i} className="metric-box">
                                            <div className="metric-value">{metric.value}</div>
                                            <div className="metric-label">{metric.label}</div>
                                        </div>
                                    ))}
                                </div>

                                {/* Technologies */}
                                <div className="case-study-tech">
                                    {study.technologies.map((tech, i) => (
                                        <span key={i} className="tech-tag">
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                {/* Link */}
                                <button className="case-study-link">
                                    View Case Study
                                    <ExternalLink size={16} />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section case-cta-section">
                <div className="dot-pattern opacity-20 absolute inset-0"></div>
                <div className="container relative z-10 text-center">
                    <h2 className="cta-title">
                        Ready to Be Our Next Success Story?
                    </h2>
                    <p className="cta-subtitle">
                        Let's create something amazing together. Get in touch with our team today.
                    </p>
                    <Link to="/contact" className="btn btn-white inline-flex">
                        Start Your Project
                        <ArrowRight size={20} />
                    </Link>
                </div>
            </section>
        </div>
    )
}

export default CaseStudies
