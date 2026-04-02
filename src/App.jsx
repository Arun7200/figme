import Navbar from './components/Navbar'
import Hero from './components/Hero'
import FeatureCard from './components/FeatureCard'
import TestimonialCard from './components/TestimonialCard'

const features = [
  {
    title: 'Fast setup',
    description: 'Launch your product experience in minutes with a clean design system.',
    accent: 'Speed'
  },
  {
    title: 'Adaptive layout',
    description: 'Content rearranges naturally for mobile, tablet and desktop views.',
    accent: 'Responsive'
  },
  {
    title: 'Polished design',
    description: 'Focused spacing, typography, and subtle visual hierarchy.',
    accent: 'Design'
  }
]

const testimonials = [
  {
    quote: 'This landing page feels modern and responsive on every device.',
    name: 'Maya Stevens',
    role: 'Product Designer'
  },
  {
    quote: 'The layout is clean, and the components are easy to reuse.',
    name: 'Liam Brooks',
    role: 'Frontend Developer'
  }
]

function App() {
  return (
    <div className="page-shell">
      <Navbar />
      <main>
        <Hero />

        <section className="section intro-section">
          <div className="section-copy">
            <span className="eyebrow">Built for modern teams</span>
            <h2>Everything you need to create memorable digital experiences.</h2>
            <p>
              A responsive React landing page crafted with consistent spacing, accessible typography,
              and reusable UI components.
            </p>
          </div>
          <div className="section-grid">
            <article className="stat-card">
              <p>300+</p>
              <span>Projects shipped</span>
            </article>
            <article className="stat-card">
              <p>24/7</p>
              <span>Support coverage</span>
            </article>
            <article className="stat-card">
              <p>95%</p>
              <span>Customer satisfaction</span>
            </article>
          </div>
        </section>

        <section id="features" className="section features-section">
          <div className="section-heading">
            <span className="eyebrow">Core features</span>
            <h2>Reusable components that stay consistent at scale.</h2>
          </div>
          <div className="cards-row">
            {features.map((feature) => (
              <FeatureCard key={feature.title} feature={feature} />
            ))}
          </div>
        </section>

        <section id="testimonials" className="section testimonial-section">
          <div className="section-heading">
            <span className="eyebrow">Customer stories</span>
            <h2>Thoughtful interaction and polished visual balance.</h2>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((item) => (
              <TestimonialCard key={item.name} testimonial={item} />
            ))}
          </div>
        </section>

        <section id="cta" className="section cta-section">
          <div>
            <h2>Ready to launch your next product?</h2>
            <p>
              Start with a responsive React experience built with modern layout patterns and a
              polished visual system.
            </p>
          </div>
          <div className="cta-actions">
            <button className="button button-primary">Get started</button>
            <button className="button button-secondary">View demo</button>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>© 2026 Assignment Landing. Crafted in React and Docker.</p>
      </footer>
    </div>
  )
}

export default App
