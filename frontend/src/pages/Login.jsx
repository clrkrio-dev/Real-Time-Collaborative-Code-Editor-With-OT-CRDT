import { Logo } from '../components/Common/Icon.jsx'

export default function Login({ onBack, onEnter }) {
  const submit = (event) => {
    event.preventDefault()
    onEnter()
  }

  return (
    <div className="login-page">
      <header className="landing-header">
        <div className="brand">
          <Logo size={24} />
          <strong>CodeDuo</strong>
        </div>
        <button className="back-home" onClick={onBack}>Back to home</button>
      </header>

      <main className="login-main">
        {/* Animated background layers */}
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

        <div className="login-shell">
          <aside className="login-aside" aria-hidden="true">
            <div className="login-aside-inner">
              <Logo size={42} />
              <h2>Code together,<br />in real time.</h2>
              <p>Shared cursors, live chat and instant version history — all in one workspace.</p>
              <ul className="login-aside-features">
                <li>
                  <span className="login-dot" />
                  Live collaborative editing
                </li>
                <li>
                  <span className="login-dot" />
                  Built-in team chat
                </li>
                <li>
                  <span className="login-dot" />
                  Instant save points
                </li>
              </ul>
            </div>
          </aside>

          <form className="login-card" onSubmit={submit}>
            <div className="login-card-header">
              <h1>Log in</h1>
              <p className="login-note">
                Demo sign-in: nothing is sent or checked against an account.
                Do not use a real password.
              </p>
            </div>

            <div className="login-fields">
              <label className="login-field">
                <span className="login-label">Display name</span>
                <div className="login-input-wrap">
                  <svg className="login-input-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path d="M10 10a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M3.5 16.5c1.6-2.4 3.9-3.6 6.5-3.6s4.9 1.2 6.5 3.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                  <input name="displayName" placeholder="How others will see you" autoComplete="nickname" />
                </div>
              </label>

              <label className="login-field">
                <span className="login-label">Email</span>
                <div className="login-input-wrap">
                  <svg className="login-input-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <rect x="2.5" y="4.5" width="15" height="11" rx="2" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M3 5.5 10 11l7-5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <input name="email" type="email" placeholder="you@example.com" autoComplete="email" />
                </div>
              </label>

              <label className="login-field">
                <span className="login-label">Password</span>
                <div className="login-input-wrap">
                  <svg className="login-input-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <rect x="4" y="8.5" width="12" height="8" rx="2" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M7 8.5V6.5a3 3 0 0 1 6 0v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                  <input
                    name="password"
                    type="password"
                    placeholder="Any value works for the demo"
                    autoComplete="current-password"
                  />
                </div>
              </label>
            </div>

            <button className="enter-editor" type="submit">
              Enter editor
              <span className="enter-arrow" aria-hidden="true">→</span>
            </button>

            <p className="login-footer-note">
              By continuing you enter a shared demo workspace.
            </p>
          </form>
        </div>
      </main>
    </div>
  )
}