import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Calendar, User, Clock, ArrowRight, Tag } from 'lucide-react'
import './Blog.css'

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState('All')

  const categories = ['All', 'Engineering', 'Design', 'Product', 'Culture']

  const posts = [
    {
      id: 1,
      title: "The Future of Serverless Architectures",
      excerpt: "Exploring the next generation of cloud computing and how it changes the way we build scalable applications.",
      category: "Engineering",
      author: "Alex Rivera",
      date: "Oct 12, 2025",
      readTime: "5 min read",
      image: "serverless-bg"
    },
    {
      id: 2,
      title: "Designing for Accessibility: Beyond Compliance",
      excerpt: "Why inclusive design matters and practical strategies to implement WCAG 2.1 guidelines effectively.",
      category: "Design",
      author: "Sarah Chen",
      date: "Oct 08, 2025",
      readTime: "4 min read",
      image: "a11y-bg"
    },
    {
      id: 3,
      title: "Optimizing React Performance for High-Scale Apps",
      excerpt: "Deep dive into memoization, virtualization, and advanced state management patterns.",
      category: "Engineering",
      author: "Mike Ross",
      date: "Sep 28, 2025",
      readTime: "8 min read",
      image: "react-perf-bg"
    },
    {
      id: 4,
      title: "Building a Culture of Continuous Innovation",
      excerpt: "How we foster an environment where experimentation is encouraged and failure is a learning opportunity.",
      category: "Culture",
      author: "Jessica Lee",
      date: "Sep 15, 2025",
      readTime: "6 min read",
      image: "culture-bg"
    },
    {
      id: 5,
      title: "Micro-Frontends: The Good, The Bad, and The Ugly",
      excerpt: "A candid look at our journey migrating a monolithic frontend to a distributed architecture.",
      category: "Engineering",
      author: "David Kim",
      date: "Aug 30, 2025",
      readTime: "10 min read",
      image: "micro-fe-bg"
    },
    {
      id: 6,
      title: "From MVP to Unicorn: Scaling Product Strategy",
      excerpt: "Key lessons learned from helping startups navigate the critical growth phase.",
      category: "Product",
      author: "Emily Watson",
      date: "Aug 12, 2025",
      readTime: "7 min read",
      image: "product-bg"
    }
  ]

  const filteredPosts = activeCategory === 'All'
    ? posts
    : posts.filter(post => post.category === activeCategory)

  return (
    <div className="blog-page">
      {/* Hero */}
      <section className="blog-hero hero-gradient">
        <div className="container text-center">
          <h1 className="blog-title">Insights & <span className="gradient-text">Perspectives</span></h1>
          <p className="blog-subtitle">Deep dives into engineering, design, and product strategy.</p>
        </div>
      </section>

      {/* Content */}
      <section className="section blog-content">
        <div className="container">
          {/* Categories */}
          <div className="category-filter">
            {categories.map(cat => (
              <button
                key={cat}
                className={`category-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Posts Grid */}
          <div className="blog-grid">
            {filteredPosts.map(post => (
              <article key={post.id} className="blog-card card card-hover">
                <div className="blog-card-image">
                  <div className="blog-category-badge">{post.category}</div>
                </div>
                <div className="blog-card-content">
                  <div className="blog-meta">
                    <span className="blog-date"><Calendar size={14} /> {post.date}</span>
                    <span className="blog-read-time"><Clock size={14} /> {post.readTime}</span>
                  </div>
                  <h2 className="blog-card-title">
                    <Link to={`/blog/${post.id}`}>{post.title}</Link>
                  </h2>
                  <p className="blog-card-excerpt">{post.excerpt}</p>
                  <div className="blog-footer">
                    <div className="blog-author">
                      <div className="author-avatar">{post.author.charAt(0)}</div>
                      <span>{post.author}</span>
                    </div>
                    <Link to={`/blog/${post.id}`} className="read-more-link">
                      Read <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section newsletter-section">
        <div className="container newsletter-container">
          <div className="newsletter-content">
            <h2>Stay in the Loop</h2>
            <p>Get the latest engineering insights delivered to your inbox.</p>
          </div>
          <div className="newsletter-form">
            <input type="email" placeholder="Enter your email" className="input" />
            <button className="btn btn-primary">Subscribe</button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Blog