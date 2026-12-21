import { useNavigate } from 'react-router-dom'

const FEATURES = [
  {
    title: 'Real-time editing',
    description: 'See changes as your teammates work, with live cursors and instant updates.',
    icon: '</>',
    color: 'blue',
  },
  {
    title: 'OT / CRDT sync',
    description: 'Merge concurrent edits without conflicts using modern CRDT technology.',
    icon: '⚡',
    color: 'purple',
  },
  {
    title: 'Team collaboration',
    description: 'Work together in a shared workspace with chat and presence indicators.',
    icon: '👥',
    color: 'emerald',
  },
  {
    title: 'Version history',
    description: 'Review, compare and restore any previous version of your code.',
    icon: '🕒',
    color: 'amber',
  },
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
          <div className="landing-visual__top">
            <div className="landing-visual__dots">
              <span /><span /><span />
            </div>
            <div className="landing-visual__tabs">
              <span className="is-active">App.jsx</span>
              <span>utils.ts</span>
              <span>styles.css</span>
            </div>
            <div className="landing-visual__status">
              <i className="live-dot" />
              <span>2 online</span>
            </div>
          </div>

          <div className="landing-visual__body">
            <div className="landing-visual__sidebar">
              <i className="is-active" />
              <i />
              <i />
              <i />
            </div>

            <div className="landing-visual__code">
              <div className="code-line">
                <span className="ln">1</span>
                <span className="tok--keyword">import</span>{' '}
                <span className="tok--ident">&#123; useState &#125;</span>{' '}
                <span className="tok--keyword">from</span>{' '}
                <span className="tok--string">'react'</span>;
              </div>
              <div className="code-line"><span className="ln">2</span></div>
              <div className="code-line">
                <span className="ln">3</span>
                <span className="tok--keyword">export</span>{' '}
                <span className="tok--keyword">default</span>{' '}
                <span className="tok--keyword">function</span>{' '}
                <span className="tok--fn">App</span>() &#123;
              </div>
              <div className="code-line">
                <span className="ln">4</span>
                <span className="indent" />
                <span className="tok--keyword">const</span> [users, setUsers] = <span className="tok--fn">useState</span>([]);
                <span className="cursor cursor--you" />
              </div>
              <div className="code-line">
                <span className="ln">5</span>
                <span className="indent" />
                <span className="tok--keyword">const</span> [active, setActive] = <span className="tok--fn">useState</span>(null);
              </div>
              <div className="code-line"><span className="ln">6</span></div>
              <div className="code-line">
                <span className="ln">7</span>
                <span className="indent" />
                <span className="tok--keyword">return</span> (
              </div>
              <div className="code-line">
                <span className="ln">8</span>
                <span className="indent-2" />
                &lt;<span className="tok--type">Workspace</span> users=&#123;users&#125; /&gt;
                <span className="cursor cursor--alex" />
              </div>
              <div className="code-line">
                <span className="ln">9</span>
                <span className="indent" />
                );
              </div>
              <div className="code-line">
                <span className="ln">10</span>
                &#125;
              </div>
            </div>
          </div>
        </div>
      </main>

      <section className="features-section" id="features">
  <div className="section-header">
    <h2 className="section-title">Everything you need to code together</h2>
    <p className="section-subtitle">
      Collaborate, communicate, and build faster with powerful features.
    </p>
  </div>

  <div className="features-grid">
    {FEATURES.map((feature, index) => (
      <article
        className="feature-card"
        key={feature.title}
        style={{ animationDelay: `${index * 80}ms` }}
      >
        <div className={`feature-icon-wrapper icon-${feature.color}`} aria-hidden="true">
          {feature.icon}
        </div>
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