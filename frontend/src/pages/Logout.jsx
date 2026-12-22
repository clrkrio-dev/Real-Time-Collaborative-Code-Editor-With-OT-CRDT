import { Logo } from '../components/Common/Icon.jsx'

export default function Logout({ onLogin, onHome }) {
  return (
    <div className="logout-page">
      <header className="landing-header">
        <button className="brand" onClick={onHome}>
          <Logo size={24} />
          <strong>CodeDuo</strong>
        </button>
      </header>

      <main className="logout-main">
        <section className="logout-card" role="status" aria-live="polite">
          <div className="logout-mark"><Logo size={42} /></div>
          <h1>You&apos;re logged out</h1>
          <p>Your editor session has been closed. You can sign in again whenever you&apos;re ready.</p>
          <button className="enter-editor" onClick={onLogin}>Log in again</button>
          <button className="logout-home" onClick={onHome}>Back to home</button>
        </section>
      </main>
    </div>
  )
}
