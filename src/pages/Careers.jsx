import React from 'react'
import { Link } from 'react-router-dom'
import {
    Briefcase,
    MapPin,
    Clock,
    DollarSign,
    Heart,
    Zap,
    Users,
    ArrowRight,
    CheckCircle2
} from 'lucide-react'
import './Careers.css'

const Careers = () => {
    const openings = [
        {
            title: 'Senior Full-Stack Engineer',
            department: 'Engineering',
            location: 'Remote / Hybrid',
            type: 'Full-time',
            salary: '$120K - $180K',
            description: 'Join our engineering team to build cutting-edge web applications using React, Node.js, and cloud technologies.',
            requirements: [
                '5+ years of full-stack development experience',
                'Expert in React, Node.js, and TypeScript',
                'Experience with cloud platforms (AWS/Azure/GCP)',
                'Strong problem-solving and communication skills'
            ]
        },
        {
            title: 'UI/UX Designer',
            department: 'Design',
            location: 'Remote',
            type: 'Full-time',
            salary: '$90K - $130K',
            description: 'Create beautiful, user-centric designs that delight users and drive business results.',
            requirements: [
                '3+ years of UI/UX design experience',
                'Proficient in Figma, Adobe XD, or Sketch',
                'Strong portfolio demonstrating design thinking',
                'Understanding of accessibility and responsive design'
            ]
        },
        {
            title: 'DevOps Engineer',
            department: 'Engineering',
            location: 'Remote / On-site',
            type: 'Full-time',
            salary: '$110K - $160K',
            description: 'Build and maintain scalable cloud infrastructure with automated CI/CD pipelines.',
            requirements: [
                '4+ years of DevOps/SRE experience',
                'Expert in Docker, Kubernetes, and Terraform',
                'Experience with AWS, Azure, or GCP',
                'Strong scripting skills (Python, Bash, etc.)'
            ]
        },
        {
            title: 'AI/ML Engineer',
            department: 'Data Science',
            location: 'Hybrid',
            type: 'Full-time',
            salary: '$130K - $190K',
            description: 'Develop intelligent solutions using machine learning and artificial intelligence.',
            requirements: [
                '3+ years of ML/AI experience',
                'Proficient in Python, TensorFlow, PyTorch',
                'Experience with NLP, computer vision, or recommendation systems',
                'Strong mathematical and statistical background'
            ]
        },
        {
            title: 'Product Manager',
            department: 'Product',
            location: 'Hybrid',
            type: 'Full-time',
            salary: '$100K - $150K',
            description: 'Lead product strategy and execution for our suite of digital products.',
            requirements: [
                '4+ years of product management experience',
                'Strong analytical and data-driven decision making',
                'Excellent communication and stakeholder management',
                'Technical background preferred'
            ]
        },
        {
            title: 'Marketing Specialist',
            department: 'Marketing',
            location: 'Remote',
            type: 'Full-time',
            salary: '$70K - $100K',
            description: 'Drive digital marketing campaigns and grow our online presence.',
            requirements: [
                '2+ years of digital marketing experience',
                'Experience with SEO, SEM, and social media marketing',
                'Proficient in Google Analytics, Google Ads',
                'Creative mindset with analytical skills'
            ]
        }
    ]

    const benefits = [
        {
            icon: DollarSign,
            title: 'Competitive Salary',
            description: 'Industry-leading compensation packages with equity options'
        },
        {
            icon: Heart,
            title: 'Health & Wellness',
            description: 'Comprehensive health insurance, gym memberships, and wellness programs'
        },
        {
            icon: Clock,
            title: 'Flexible Hours',
            description: 'Work-life balance with flexible schedules and unlimited PTO'
        },
        {
            icon: Zap,
            title: 'Growth Opportunities',
            description: 'Continuous learning budget and career development programs'
        },
        {
            icon: Users,
            title: 'Amazing Team',
            description: 'Work with talented, passionate people who love what they do'
        },
        {
            icon: MapPin,
            title: 'Remote First',
            description: 'Work from anywhere with occasional team meetups'
        }
    ]

    const values = [
        {
            title: 'Innovation',
            description: 'We embrace new technologies and creative solutions'
        },
        {
            title: 'Excellence',
            description: 'We strive for the highest quality in everything we do'
        },
        {
            title: 'Collaboration',
            description: 'We believe in the power of teamwork and open communication'
        },
        {
            title: 'Integrity',
            description: 'We operate with honesty, transparency, and ethical standards'
        }
    ]

    return (
        <div className="careers-page">
            {/* Hero Section */}
            <section className="careers-hero hero-gradient">
                <div className="grid-pattern opacity-20 absolute inset-0"></div>
                <div className="container relative z-10 text-center">
                    <div className="career-hero-badge animate-fade-in-up delay-100">
                        <Briefcase size={16} />
                        Join Our Team
                    </div>

                    <h1 className="careers-hero-title animate-fade-in-up delay-200">
                        Build the Future
                        <br />
                        <span className="gradient-text">With CODESCAPE</span>
                    </h1>

                    <p className="careers-hero-subtitle animate-fade-in-up delay-300">
                        Join a team of passionate engineers, designers, and innovators creating world-class digital solutions.
                    </p>

                    <div className="careers-stats">
                        {[
                            { value: '50+', label: 'Team Members' },
                            { value: '15+', label: 'Countries' },
                            { value: '4.9/5', label: 'Glassdoor Rating' },
                            { value: '95%', label: 'Retention Rate' }
                        ].map((stat, index) => (
                            <div key={index} className="career-stat-item">
                                <div className="career-stat-value gradient-text">{stat.value}</div>
                                <div className="career-stat-label">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="section bg-dark-900">
                <div className="container">
                    <div className="text-center mb-16">
                        <h2 className="section-title">Our Values</h2>
                        <p className="section-subtitle mx-auto">
                            The principles that guide everything we do
                        </p>
                    </div>

                    <div className="values-grid">
                        {values.map((value, index) => (
                            <div key={index} className="card card-hover text-center hover-lift">
                                <h3 className="value-title gradient-text">{value.title}</h3>
                                <p className="value-desc">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Benefits */}
            <section className="section">
                <div className="container">
                    <div className="text-center mb-16">
                        <h2 className="section-title">Benefits & Perks</h2>
                        <p className="section-subtitle mx-auto">
                            We take care of our team
                        </p>
                    </div>

                    <div className="benefits-grid">
                        {benefits.map((benefit, index) => (
                            <div key={index} className="card card-hover hover-lift">
                                <div className="benefit-icon-wrapper">
                                    <benefit.icon size={24} />
                                </div>
                                <h3 className="benefit-title">{benefit.title}</h3>
                                <p className="benefit-desc">{benefit.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Open Positions */}
            <section className="section bg-dark-900">
                <div className="container">
                    <div className="text-center mb-16">
                        <h2 className="section-title">Open Positions</h2>
                        <p className="section-subtitle mx-auto">
                            Find your next opportunity
                        </p>
                    </div>

                    <div className="jobs-list">
                        {openings.map((job, index) => (
                            <div key={index} className="card card-hover job-card">
                                <div className="job-content">
                                    <div className="job-header">
                                        <div className="job-icon-wrapper">
                                            <Briefcase size={24} />
                                        </div>
                                        <div>
                                            <h3 className="job-title">{job.title}</h3>
                                            <div className="job-meta">
                                                <span><Users size={16} />{job.department}</span>
                                                <span><MapPin size={16} />{job.location}</span>
                                                <span><Clock size={16} />{job.type}</span>
                                                <span><DollarSign size={16} />{job.salary}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <p className="job-description">{job.description}</p>

                                    <div className="job-requirements">
                                        {job.requirements.map((req, i) => (
                                            <div key={i} className="requirement-item">
                                                <CheckCircle2 size={16} />
                                                {req}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <Link to="/contact" className="btn btn-primary job-apply-btn">
                                    Apply Now
                                    <ArrowRight size={20} />
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section career-cta-section">
                <div className="dot-pattern opacity-20 absolute inset-0"></div>
                <div className="container relative z-10 text-center">
                    <h2 className="cta-title">Don't See a Perfect Fit?</h2>
                    <p className="cta-subtitle">
                        We're always looking for talented people. Send us your resume and let's talk!
                    </p>
                    <Link to="/contact" className="btn btn-white inline-flex">
                        Get in Touch
                        <ArrowRight size={20} />
                    </Link>
                </div>
            </section>
        </div>
    )
}

export default Careers
