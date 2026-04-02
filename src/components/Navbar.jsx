function Navbar() {
  return (
    <header className="navbar">
      <div className="brand">Launchly</div>
      <nav className="nav-links">
        <a href="#features" className="nav-link">Features</a>
        <a href="#testimonials" className="nav-link">Testimonials</a>
        <a href="#cta" className="nav-link">Get started</a>
      </nav>
      <div className="nav-actions">
        <button className="button button-secondary">Request demo</button>
        <button className="button button-primary">Sign up</button>
      </div>
    </header>
  )
}

export default Navbar
