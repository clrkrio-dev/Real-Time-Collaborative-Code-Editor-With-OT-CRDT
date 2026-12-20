import { useNavigate } from 'react-router-dom'

const FEATURES = [
  { title: 'Real-time editing', description: 'See changes as your teammates work.' },
  { title: 'OT / CRDT sync', description: 'Merge concurrent edits without conflicts.' },
  { title: 'Team collaboration', description: 'Work together in a shared workspace.' },
  { title: 'Version history', description: 'Review and restore saved changes.' },
]

export default function LandingPage() {
  const navigate = useNavigate()

  return (
    <div className="app-container">
      <header className="navbar">
        <a href="#home" className="logo">
          <span className="logo-icon">&lt;/&gt;</span> CollabCode
        </a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#features" className="nav-link">Features</a>
          <a href="#how-it-works" className="nav-link">How It Works</a>
        </nav>
        <div className="nav-actions">
          <button type="button" className="btn-login" onClick={() => navigate('/login')}>Log In</button>
          <button type="button" className="btn-primary" onClick={() => navigate('/login')}>Get Started →</button>
        </div>
      </header>

      <main className="hero-section" id="home">
        <div className="hero-content">
          <div className="badge"><span className="badge-dot" />Real-time collaboration</div>
          <h1 className="hero-title">
            <span>Code together.</span>
            <span className="highlight">Build without</span>
            <span className="highlight">boundaries.</span>
          </h1>
          <p className="hero-subtitle">
            A collaborative code workspace built for seamless editing and conflict-free synchronization.
          </p>
          <div className="hero-buttons">
            <button type="button" className="btn-primary btn-pill btn-glow" onClick={() => navigate('/login')}>
              Start coding for free →
            </button>
            <a className="btn-secondary" href="#features">Explore features</a>
          </div>
        </div>

        <div className="landing-visual" aria-hidden="true">
          <div className="landing-visual__top"><span /><span /><span /></div>
          <div className="landing-visual__body">
            <div className="landing-visual__sidebar"><i /><i /><i /><i /></div>
            <div className="landing-visual__code">
              <i /><i /><i /><i /><i /><i />
            </div>
          </div>
        </div>
      </main>

      <section className="features-section" id="features">
        <div className="section-header">
          <h2 className="section-title">Everything you need to code together</h2>
          <p className="section-subtitle">Collaborate, communicate, and build faster with powerful features.</p>
        </div>
        <div className="features-grid">
          {FEATURES.map((feature) => (
            <article className="feature-card" key={feature.title}>
              <div className="feature-icon-wrapper icon-blue" aria-hidden="true">&lt;/&gt;</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="footer" id="how-it-works">
        <div className="footer-logo"><span className="logo-icon">&lt;/&gt;</span> CollabCode</div>
        <span>Code together. Build better.</span>
        <button type="button" className="footer-link" onClick={() => navigate('/login')}>Open workspace</button>
      </footer>
    </div>
  )
}
