import { Logo } from '../components/Common/Icon.jsx'

export default function Logout({ onLogin, onHome }) {
  return (
    <div className="logout-page">
      <header className="landing-header">
        <button className="brand" onClick={onHome}>
          <Logo size={24} />
          <strong>CodeDuo</strong>
        </button>
        <button className="back-home" onClick={onHome}>Back to home</button>
      </header>

      <main className="logout-main">
        {/* Animated background — same as login */}
        <div className="login-bg-orbs" aria-hidden="true">
          <span className="orb orb-1" />
          <span className="orb orb-2" />
          <span className="orb orb-3" />
        </div>
        <div className="login-bg-particles" aria-hidden="true">
          {Array.from({ length: 18 }).map((_, i) => (
            <span key={i} className="particle" style={{ '--i': i }} />
          ))}
        </div>

        <section className="logout-shell" role="status" aria-live="polite">
          <div className="logout-card">
            <div className="logout-mark">
              <span className="logout-mark-ring" aria-hidden="true" />
              <Logo size={42} />
            </div>

            <p className="logout-badge">
              <span className="logout-badge-dot" />
              Session closed
            </p>

            <h1>You&apos;re logged out</h1>
            <p className="logout-copy">
              Your editor session has been closed. You can sign in again
              whenever you&apos;re ready — your shared workspace will be waiting.
            </p>

            <button className="enter-editor" onClick={onLogin}>
              Log in again
              <span className="enter-arrow" aria-hidden="true">→</span>
            </button>

            <button className="logout-home" onClick={onHome}>
              Back to home
            </button>
          </div>
        </section>
      </main>
    </div>
  )
}