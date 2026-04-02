function Hero() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <span className="eyebrow">Design-led landing page</span>
        <h1>Build beautiful product experiences with React.</h1>
        <p>
          Clean, responsive layouts with reusable components and strong visual hierarchy. This page is
          styled for mobile, tablet, and desktop by default.
        </p>
        <div className="hero-actions">
          <button className="button button-primary">Start free trial</button>
          <button className="button button-secondary">See the preview</button>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-panel">
          <div className="hero-card">
            <p className="eyebrow">Performance</p>
            <h3>Fast load times</h3>
            <p>Optimized structure, minimal bundle size, and clean CSS deliver a polished page quickly.</p>
          </div>
          <div className="stats-list">
            <div className="stat-item">
              <strong>99%</strong>
              <span>Speed score</span>
            </div>
            <div className="stat-item">
              <strong>4.9/5</strong>
              <span>User rating</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
