import Icon, { Logo } from '../components/Common/Icon.jsx'

export default function Home({ onLogin, onStart }) {
  const features = [
    ['people', 'Live cursors', 'See where everyone is, each in their own colour.'],
    ['chat', 'Chat beside the code', 'Talk through a change without leaving the file.'],
    ['run', 'Run in place', 'Execute JavaScript and TypeScript in the built-in terminal.'],
    ['branch', 'Save points', 'Commit, compare and restore earlier versions.'],
  ]

  return (
    <div className="landing-page">
      <header className="landing-header">
        <button className="brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <Logo size={24} />
          <strong>Tandem</strong>
        </button>
        <nav>
          <button className="features-link" onClick={() => document.querySelector('#features')?.scrollIntoView({ behavior: 'smooth' })}>Features</button>
          <button className="landing-login" onClick={onLogin}>Log in</button>
        </nav>
      </header>

      <main className="landing-main">
        <div className="landing-copy">
          <h1>Two heads,<br /><span>one file.</span></h1>
          <p>Tandem is a shared code editor. Write, run and talk about<br className="desktop-break" /> code together while every change stays in step.</p>
          <button className="start-coding" onClick={onStart}>Start coding</button>
        </div>

        <div className="code-preview" aria-label="Code editor preview">
          <div className="code-lines">
            <span><b>function</b> review(change) {'{'}</span>
            <span>&nbsp;&nbsp;<b>const</b> notes = read(change) <em className="inline-tag pink">Mike</em></span>
            <span>&nbsp;&nbsp;<b>if</b> (notes.length === 0) {'{'}</span>
            <span>&nbsp;&nbsp;&nbsp;&nbsp;return <q>&apos;ship it&apos;</q><em className="inline-tag yellow">Jun</em></span>
            <span>&nbsp;&nbsp;{'}'}</span>
            <span>&nbsp;&nbsp;return notes</span>
            <span>{'}'}</span>
          </div>
        </div>

        <section className="feature-grid" id="features">
          {features.map(([icon, title, text]) => (
            <article className="feature-card" key={title}>
              <Icon name={icon} size={24} />
              <h2>{title}</h2>
              <p>{text}</p>
            </article>
          ))}
        </section>
      </main>

      <footer className="landing-footer">A student project built with React, Monaco Editor and Yjs.</footer>
    </div>
  )
}
