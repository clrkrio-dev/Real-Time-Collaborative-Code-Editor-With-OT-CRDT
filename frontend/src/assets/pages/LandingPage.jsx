import { useNavigate } from 'react-router-dom'
import '@fortawesome/fontawesome-free/css/all.min.css'
import '../styles/landing.css'

const FEATURES = [
  {
    title: 'Edit together, live',
    description: 'See teammates’ changes and cursors as they happen, without refreshing or losing your flow.',
    icon: 'fa-code',
    color: 'blue',
  },
  {
    title: 'Stay in sync',
    description: 'Conflict-free OT and CRDT collaboration keeps every copy of your code up to date.',
    icon: 'fa-bolt',
    color: 'violet',
  },
  {
    title: 'Built for your team',
    description: 'Share a workspace, see who’s online, and talk through the tricky parts together.',
    icon: 'fa-users',
    color: 'green',
  },
  {
    title: 'Every change, remembered',
    description: 'Explore version history and restore an earlier version whenever you need it.',
    icon: 'fa-clock-rotate-left',
    color: 'orange',
  },
]

const STEPS = [
  { number: '01', title: 'Create a workspace', description: 'Start a shared space for your project and invite your teammates.' },
  { number: '02', title: 'Write code together', description: 'Edit side by side with live cursors and changes in sync.' },
  { number: '03', title: 'Keep building', description: 'Review your history, share ideas, and ship something great.' },
]

export default function LandingPage() {
  const navigate = useNavigate()

  return (
    <div className="landing-page" id="home">
      <header className="landing-nav">
        <a href="#home" className="landing-brand" aria-label="CollabCode home">
          <span className="landing-brand__icon"><i className="fa-solid fa-code" aria-hidden="true" /></span>
          <span>Collab<span>Code</span></span>
        </a>

        <nav className="landing-nav__links" aria-label="Main navigation">
          <a href="#features">Features</a>
          <a href="#how-it-works">How it works</a>
        </nav>

        <div className="landing-nav__actions">
          <button type="button" className="landing-button landing-button--text" onClick={() => navigate('/login')}>Sign in</button>
          <button type="button" className="landing-button landing-button--small" onClick={() => navigate('/login')}>
            Get started <i className="fa-solid fa-arrow-right" aria-hidden="true" />
          </button>
        </div>
      </header>

      <main>
        <section className="landing-hero">
          <div className="landing-hero__copy">
            <h1>CollabCode</h1>
            <p className="landing-hero__description">
              Code together in <strong>real time</strong>. Share a workspace, see every change, and let <strong>conflict-free sync</strong> keep your team moving.
            </p>
            <div className="landing-hero__actions">
              <button type="button" className="landing-button landing-button--primary" onClick={() => navigate('/login')}>
                Start coding for free <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </button>
              <a className="landing-button landing-button--outline" href="#features">
                <i className="fa-regular fa-circle-play" aria-hidden="true" /> See how it works
              </a>
            </div>
          </div>

          <div className="landing-preview" aria-label="Preview of the CollabCode editor">
            <div className="landing-preview__titlebar">
              <div className="landing-preview__window-dots" aria-hidden="true"><i /><i /><i /></div>
              <span className="landing-preview__workspace"><i className="fa-solid fa-code" aria-hidden="true" /> collabcode <i className="fa-solid fa-chevron-down" aria-hidden="true" /></span>
              <div className="landing-preview__presence">
                <span className="landing-avatar landing-avatar--blue">J</span>
                <span className="landing-avatar landing-avatar--purple">A</span>
                <span className="landing-preview__online"><i /> 2 online</span>
              </div>
            </div>
            <div className="landing-preview__tabs">
              <span className="landing-preview__tab landing-preview__tab--active"><i className="fa-brands fa-react" aria-hidden="true" /> App.jsx <b /></span>
              <span className="landing-preview__tab"><i className="fa-brands fa-js" aria-hidden="true" /> utils.js</span>
              <span className="landing-preview__tab"><i className="fa-brands fa-css3-alt" aria-hidden="true" /> styles.css</span>
              <span className="landing-preview__tab-action"><i className="fa-solid fa-plus" aria-hidden="true" /></span>
            </div>
            <div className="landing-preview__content">
              <aside className="landing-preview__activity" aria-hidden="true">
                <i className="fa-regular fa-copy is-active" />
                <i className="fa-solid fa-magnifying-glass" />
                <i className="fa-solid fa-code-branch" />
                <i className="fa-regular fa-clock" />
                <i className="fa-solid fa-gear landing-preview__activity-bottom" />
              </aside>
              <div className="landing-preview__files">
                <div className="landing-preview__files-title">EXPLORER <i className="fa-solid fa-ellipsis" /></div>
                <div className="landing-preview__folder"><i className="fa-solid fa-chevron-down" /> COLLABCODE</div>
                <div className="landing-preview__file is-selected"><i className="fa-brands fa-react" /> App.jsx</div>
                <div className="landing-preview__file"><i className="fa-brands fa-js" /> utils.js</div>
                <div className="landing-preview__file"><i className="fa-brands fa-css3-alt" /> styles.css</div>
                <div className="landing-preview__file"><i className="fa-solid fa-file-lines" /> README.md</div>
                <div className="landing-preview__team">
                  <span className="landing-preview__team-label">WORKING TOGETHER</span>
                  <div><span className="landing-avatar landing-avatar--blue">J</span><span>Jordan</span><i>Editing App.jsx</i></div>
                  <div><span className="landing-avatar landing-avatar--purple">A</span><span>Alex</span><i>Online</i></div>
                </div>
              </div>
              <div className="landing-preview__editor">
                <div className="landing-code-line"><span className="landing-line-number">1</span><span><b>import</b> &#123; useState &#125; <b>from</b> <em>'react'</em>;</span></div>
                <div className="landing-code-line"><span className="landing-line-number">2</span></div>
                <div className="landing-code-line"><span className="landing-line-number">3</span><span><b>export default function</b> <strong>Workspace</strong>() &#123;</span></div>
                <div className="landing-code-line landing-code-line--active"><span className="landing-line-number">4</span><span className="landing-indent" /><b>const</b> [users, setUsers] = <strong>useState</strong>([]);<span className="landing-cursor"><i />Jordan</span></div>
                <div className="landing-code-line"><span className="landing-line-number">5</span><span className="landing-indent" /><b>const</b> [project, setProject] = <strong>useState</strong>(<em>'collabcode'</em>);</div>
                <div className="landing-code-line"><span className="landing-line-number">6</span></div>
                <div className="landing-code-line"><span className="landing-line-number">7</span><span className="landing-indent" /><b>return</b> (</div>
                <div className="landing-code-line landing-code-line--peer"><span className="landing-line-number">8</span><span className="landing-indent landing-indent--double" />&lt;<strong>Editor</strong> users=&#123;users&#125; /&gt;<span className="landing-cursor landing-cursor--peer"><i />Alex</span></div>
                <div className="landing-code-line"><span className="landing-line-number">9</span><span className="landing-indent" />);</div>
                <div className="landing-code-line"><span className="landing-line-number">10</span>&#125;</div>
                <div className="landing-editor-status"><span><i className="fa-solid fa-code-branch" /> main</span><span><i className="fa-solid fa-arrows-rotate" /> Synced</span><span>JavaScript JSX</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="landing-features" id="features">
          <div className="landing-section-heading">
            <span className="landing-section-kicker">MADE FOR THE WAY TEAMS CODE</span>
            <h2>Everything in sync.<br /><span>Nothing in your way.</span></h2>
            <p>All the tools your team needs to turn good ideas into great code, together.</p>
          </div>
          <div className="landing-feature-grid">
            {FEATURES.map((feature) => (
              <article className="landing-feature" key={feature.title}>
                <div className={`landing-feature__icon landing-feature__icon--${feature.color}`}>
                  <i className={`fa-solid ${feature.icon}`} aria-hidden="true" />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <i className="fa-solid fa-arrow-up-right-from-square landing-feature__arrow" aria-hidden="true" />
              </article>
            ))}
          </div>
        </section>

        <section className="landing-steps" id="how-it-works">
          <div className="landing-steps__intro">
            <span className="landing-section-kicker">LESS SETUP. MORE SHIPPING.</span>
            <h2>Good things happen<br />when we <span>build together.</span></h2>
            <p>Get your team into a shared workspace and start creating, without the setup getting in your way.</p>
            <button type="button" className="landing-button landing-button--primary" onClick={() => navigate('/login')}>
              Open your workspace <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </button>
          </div>
          <div className="landing-steps__list">
            {STEPS.map((step) => (
              <article className="landing-step" key={step.number}>
                <span>{step.number}</span>
                <div><h3>{step.title}</h3><p>{step.description}</p></div>
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="landing-footer">
        <a href="#home" className="landing-brand">
          <span className="landing-brand__icon"><i className="fa-solid fa-code" aria-hidden="true" /></span>
          <span>Collab<span>Code</span></span>
        </a>
        <p>Built for better collaboration.</p>
        <a href="#home" className="landing-footer__top">Back to top <i className="fa-solid fa-arrow-up" aria-hidden="true" /></a>
      </footer>
    </div>
  )
}
