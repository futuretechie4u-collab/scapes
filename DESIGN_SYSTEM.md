# CODESCAPE Design System - Quick Reference

## 🎨 Custom Tailwind Classes

### Layout & Container
```jsx
<div className="container">           // Max-width container with padding
<div className="section">             // Section with vertical padding (py-20 md:py-32)
```

### Buttons
```jsx
<button className="btn btn-primary">          // Primary gradient button
<button className="btn btn-secondary">        // Secondary dark button
<button className="btn btn-outline">          // Outlined button
<button className="btn btn-ghost">            // Ghost button
```

### Cards
```jsx
<div className="card">                        // Basic card
<div className="card card-hover">             // Card with hover effect
<div className="glass-card">                  // Glassmorphism card
```

### Typography
```jsx
<h1 className="section-title">                // Large section title
<p className="section-subtitle">              // Section subtitle
<span className="gradient-text">              // Gradient text effect
```

### Backgrounds & Patterns
```jsx
<div className="hero-gradient">               // Hero section gradient
<div className="grid-pattern">                // Grid background pattern
<div className="dot-pattern">                 // Dot background pattern
```

### Effects
```jsx
<div className="glow-primary">                // Primary glow effect
<div className="glow-accent">                 // Accent glow effect
<div className="gradient-border">             // Gradient border
```

### Forms
```jsx
<input className="input" />                   // Styled input field
<textarea className="textarea" />             // Styled textarea
```

### Navigation
```jsx
<nav className="navbar-pill">                 // Floating navbar pill
```

### Status Badges
```jsx
<span className="status-badge success">       // Success badge
<span className="status-badge warning">       // Warning badge
<span className="status-badge info">          // Info badge
```

### Utilities
```jsx
<div className="scrollbar-hide">              // Hide scrollbar
<div className="scrollbar-custom">            // Custom scrollbar
<div className="skeleton">                    // Loading skeleton
<div className="focus-ring">                  // Focus ring
```

---

## 🎨 Color Classes

### Primary Colors
- `text-primary-400` - Primary text
- `bg-primary-500` - Primary background
- `border-primary-500` - Primary border
- `hover:text-primary-300` - Primary hover

### Accent Colors
- `text-accent-400` - Accent text
- `bg-accent-500` - Accent background
- `border-accent-500` - Accent border

### Dark Theme
- `bg-dark-950` - Darkest background
- `bg-dark-900` - Dark background
- `bg-dark-800` - Medium dark
- `text-dark-50` - Light text
- `text-dark-300` - Medium text
- `text-dark-400` - Muted text

---

## 🎬 Animation Classes

### Tailwind Animations
```jsx
<div className="animate-fade-in">             // Fade in
<div className="animate-slide-up">            // Slide up
<div className="animate-slide-down">          // Slide down
<div className="animate-scale-in">            // Scale in
<div className="animate-float">               // Floating effect
<div className="animate-glow">                // Glowing effect
```

### Framer Motion (Common Patterns)

**Fade in on mount:**
```jsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
>
```

**Fade in on scroll:**
```jsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.5 }}
>
```

**Stagger children:**
```jsx
{items.map((item, index) => (
  <motion.div
    key={index}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
  >
))}
```

**Hover scale:**
```jsx
<motion.div
  whileHover={{ scale: 1.05 }}
  transition={{ duration: 0.2 }}
>
```

---

## 📐 Responsive Breakpoints

```
sm:  640px   // Small devices
md:  768px   // Medium devices
lg:  1024px  // Large devices
xl:  1280px  // Extra large devices
2xl: 1536px  // 2X large devices
```

**Usage:**
```jsx
<div className="text-sm md:text-base lg:text-lg">
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
```

---

## 🎯 Common Patterns

### Hero Section
```jsx
<section className="section hero-gradient relative overflow-hidden">
  <div className="absolute inset-0 grid-pattern opacity-20"></div>
  <div className="container relative z-10">
    <h1 className="section-title">
      Your Title
      <br />
      <span className="gradient-text">Gradient Part</span>
    </h1>
    <p className="section-subtitle mx-auto">
      Your subtitle text
    </p>
  </div>
</section>
```

### Feature Card
```jsx
<div className="card card-hover">
  <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center mb-4">
    <Icon className="w-6 h-6 text-primary-400" />
  </div>
  <h3 className="text-xl font-bold mb-3">Title</h3>
  <p className="text-dark-400">Description</p>
</div>
```

### CTA Section
```jsx
<section className="section bg-gradient-to-r from-primary-600 to-accent-600 relative overflow-hidden">
  <div className="absolute inset-0 dot-pattern opacity-20"></div>
  <div className="container relative z-10 text-center">
    <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
      Your CTA Headline
    </h2>
    <Link to="/contact" className="btn bg-white text-primary-600">
      Get Started
    </Link>
  </div>
</section>
```

### Metric Display
```jsx
<div className="grid grid-cols-2 md:grid-cols-4 gap-6">
  <div className="text-center">
    <div className="text-3xl font-bold gradient-text mb-2">150+</div>
    <div className="text-sm text-dark-400">Projects</div>
  </div>
</div>
```

---

## 🔤 Typography Scale

```jsx
text-xs      // 0.75rem (12px)
text-sm      // 0.875rem (14px)
text-base    // 1rem (16px)
text-lg      // 1.125rem (18px)
text-xl      // 1.25rem (20px)
text-2xl     // 1.5rem (24px)
text-3xl     // 1.875rem (30px)
text-4xl     // 2.25rem (36px)
text-5xl     // 3rem (48px)
text-6xl     // 3.75rem (60px)
text-7xl     // 4.5rem (72px)
text-8xl     // 6rem (96px)
```

---

## 🎨 Gradient Combinations

### Text Gradients
```jsx
<span className="bg-gradient-to-r from-primary-400 via-accent-400 to-primary-500 bg-clip-text text-transparent">
  Gradient Text
</span>
```

### Background Gradients
```jsx
<div className="bg-gradient-to-r from-primary-600 to-accent-600">
<div className="bg-gradient-to-br from-primary-500/20 to-accent-500/20">
```

---

## 🌟 Icon Usage (Lucide React)

```jsx
import { Icon1, Icon2 } from 'lucide-react'

<Icon1 className="w-5 h-5" />                 // Small icon
<Icon2 className="w-6 h-6 text-primary-400" /> // Medium colored icon
```

**Common Icons:**
- `ArrowRight` - CTAs
- `CheckCircle2` - Features/Benefits
- `Code2` - Development
- `Smartphone` - Mobile
- `Cloud` - Cloud services
- `Palette` - Design
- `Brain` - AI/ML
- `Shield` - Security
- `Zap` - Performance
- `Users` - Team/Clients

---

## 💡 Pro Tips

1. **Always use container:** Wrap content in `<div className="container">` for consistent padding
2. **Combine card classes:** Use `card card-hover` for interactive cards
3. **Layer z-index:** Use `relative z-10` on content over background patterns
4. **Opacity for patterns:** Use `opacity-20` or `opacity-30` on background patterns
5. **Gradient text:** Use `gradient-text` class for eye-catching headlines
6. **Responsive grids:** Always start with `grid-cols-1` then add breakpoints
7. **Gap consistency:** Use `gap-6` or `gap-8` for consistent spacing
8. **Hover effects:** Combine with `transition-all duration-300` for smooth animations

---

## 🚀 Quick Component Templates

### Service Card
```jsx
<div className="card card-hover">
  <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center mb-4">
    <Icon className="w-6 h-6 text-primary-400" />
  </div>
  <h3 className="text-2xl font-bold mb-3">Service Name</h3>
  <p className="text-dark-400 mb-4">Description</p>
  <ul className="space-y-2">
    <li className="flex items-center gap-2 text-sm text-dark-300">
      <CheckCircle2 className="w-4 h-4 text-primary-400" />
      Feature 1
    </li>
  </ul>
</div>
```

### Testimonial Card
```jsx
<div className="card card-hover">
  <div className="flex gap-1 mb-4">
    {[...Array(5)].map((_, i) => (
      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
    ))}
  </div>
  <p className="text-dark-300 mb-6 italic">"Testimonial text"</p>
  <div className="flex items-center gap-3">
    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-accent-500" />
    <div>
      <div className="font-semibold">Name</div>
      <div className="text-sm text-dark-400">Role</div>
    </div>
  </div>
</div>
```

---

**Remember:** The design system is built for consistency. Use these classes to maintain the CODESCAPE brand identity across all pages!
