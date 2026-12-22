import { useEffect } from 'react'
import Icon, { Logo } from '../components/Common/Icon.jsx'

const stories = [
  {
    id: 'edit-together',
    eyebrow: 'Stay in sync',
    title: 'Code together, naturally.',
    text: 'See collaborators move through the same file in real time. Your edits stay in step, so everyone can focus on the work.',
    link: 'Start a shared session',
    art: 'editor',
  },
  {
    id: 'talk-in-context',
    eyebrow: 'Keep the conversation close',
    title: 'Talk through the tricky parts.',
    text: 'Keep the conversation beside the code. Share an idea, ask a question, and get back to building without switching tools.',
    link: 'Bring your team in',
    art: 'chat',
  },
  {
    id: 'save-points',
    eyebrow: 'Make changes with confidence',
    title: 'Every step has a way back.',
    text: 'Save a point in your work, compare what changed, and restore an earlier version whenever your team needs it.',
    link: 'Try the editor',
    art: 'versions',
  },
]

function EditorMockup() {
  return (
    <div className="demo-window editor-demo" aria-label="Illustration of collaborators editing code">
      <div className="demo-titlebar"><span /><span /><span /><div className="demo-search">collaborative-session</div></div>
      <div className="demo-tabs"><span className="selected">⌘&nbsp; app.js</span><span>◇&nbsp; utils.js</span><span>◇&nbsp; README.md</span></div>
      <div className="demo-code">
        <div><i>1</i><b>function</b> welcome(team) {'{'}</div>
        <div><i>2</i>&nbsp;&nbsp;<b>const</b> message = <em>&apos;Good ideas grow together&apos;</em></div>
        <div><i>3</i>&nbsp;&nbsp;<b>return</b> team.map((person) =&gt; {'{'}</div>
        <div className="cursor-line"><i>4</i>&nbsp;&nbsp;&nbsp;&nbsp;name: person.name,<span className="cursor-tag">Alex</span></div>
        <div><i>5</i>&nbsp;&nbsp;&nbsp;&nbsp;color: person.color,</div>
        <div><i>6</i>&nbsp;&nbsp;{'}'})</div>
        <div><i>7</i>{'}'}</div>
      </div>
      <div className="demo-status"><span>◉&nbsp; shared-session</span><span>JavaScript</span></div>
    </div>
  )
}

function ChatMockup() {
  return (
    <div className="demo-window chat-demo" aria-label="Illustration of chat alongside code">
      <div className="demo-titlebar"><span /><span /><span /><div className="demo-search">team-workspace</div></div>
      <div className="chat-demo-content">
        <div className="chat-code">
          <div className="demo-tabs"><span className="selected">◇&nbsp; review.ts</span></div>
          <div className="demo-code">
            <div><i>8</i><b>const</b> result = await merge(</div>
            <div><i>9</i>&nbsp;&nbsp;branch,</div>
            <div className="cursor-line"><i>10</i>&nbsp;&nbsp;reviewers<span className="cursor-tag coral">Mika</span></div>
            <div><i>11</i>)</div>
            <div><i>12</i><b>if</b> (result.ready) {'{'}</div>
            <div><i>13</i>&nbsp;&nbsp;publish(result)</div>
            <div><i>14</i>{'}'}</div>
          </div>
        </div>
        <aside className="chat-demo-panel">
          <strong><Icon name="chat" size={15} /> Team chat</strong>
          <div className="chat-bubble"><b>Alex</b><p>I think this is ready to merge.</p></div>
          <div className="chat-bubble coral-bubble"><b>Mika</b><p>Agreed! Nice catch on the edge case.</p></div>
          <div className="chat-input-mock">Write a message… <span>↗</span></div>
        </aside>
      </div>
    </div>
  )
}

function VersionMockup() {
  return (
    <div className="demo-window version-demo" aria-label="Illustration of version history">
      <div className="demo-titlebar"><span /><span /><span /><div className="demo-search">save-points</div></div>
      <div className="version-layout">
        <aside className="version-list">
          <strong>Save points</strong>
          <div className="version-entry current"><i /> <span><b>Polish shared editor</b><small>Alex · just now</small></span></div>
          <div className="version-entry"><i /> <span><b>Add chat panel</b><small>Mika · 12 min ago</small></span></div>
          <div className="version-entry"><i /> <span><b>Start workspace</b><small>Alex · 34 min ago</small></span></div>
        </aside>
        <div className="version-diff">
          <div className="diff-toolbar">Polish shared editor <span>Compare&nbsp; · &nbsp;Restore</span></div>
          <div className="diff-line"><i>22</i><del>- const mode = &quot;solo&quot;</del></div>
          <div className="diff-line added"><i>22</i><ins>+ const mode = &quot;together&quot;</ins></div>
          <div className="diff-line"><i>23</i>&nbsp;&nbsp;startWorkspace(mode)</div>
          <div className="diff-line"><i>24</i>&nbsp;&nbsp;shareChanges()</div>
        </div>
      </div>
    </div>
  )
}

const artByName = { editor: EditorMockup, chat: ChatMockup, versions: VersionMockup }

export default function Home({ onLogin, onStart }) {
  useEffect(() => {
    const items = document.querySelectorAll('.scroll-reveal')
    if (!('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.16, rootMargin: '0px 0px -40px 0px' })

    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="landing-page">
      <header className="landing-header">
        <button className="brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <Logo size={24} />
          <strong>CodeDuo</strong>
        </button>
        <nav>
          <a className="features-link" href="#features">Features</a>
          <button className="landing-login" onClick={onLogin}>Log in</button>
        </nav>
      </header>

      <main className="landing-main">
        <section className="landing-hero">
          <div className="landing-copy scroll-reveal">
            <p className="landing-eyebrow"><span /> REAL-TIME COLLABORATION</p>
            <h1>Two heads,<br /><span>one file.</span></h1>
            <p className="hero-description">Write, run and talk about code together. Every cursor, every change, in sync.</p>
            <button className="start-coding" onClick={onStart}>Start coding <span aria-hidden="true">→</span></button>
          </div>
          <div className="hero-art scroll-reveal"><EditorMockup /></div>
          <a className="scroll-cue" href="#features"><span /> Scroll to explore</a>
        </section>

        <section className="story-intro scroll-reveal" id="features">
          <p className="landing-eyebrow">A BETTER WAY TO BUILD TOGETHER</p>
          <h2>One shared space.<br /><span>A hundred ways to make it yours.</span></h2>
        </section>

        {stories.map((story, index) => {
          const Art = artByName[story.art]
          return (
            <section className={`story-section ${index % 2 ? 'story-reverse' : ''}`} id={story.id} key={story.id}>
              <div className="story-copy scroll-reveal">
                <p className="landing-eyebrow">{story.eyebrow}</p>
                <h2>{story.title}</h2>
                <p>{story.text}</p>
                <button className="story-link" onClick={onStart}>{story.link} <span aria-hidden="true">›</span></button>
              </div>
              <div className="story-art scroll-reveal"><Art /></div>
            </section>
          )
        })}

        <section className="landing-cta scroll-reveal">
          <Logo size={34} />
          <h2>Better work happens together.</h2>
          <p>Open a workspace and bring your ideas into sync.</p>
          <button className="start-coding" onClick={onStart}>Start coding <span aria-hidden="true">→</span></button>
        </section>
      </main>

      <footer className="landing-footer">A student project built with React, Monaco Editor and Yjs.</footer>
    </div>
  )
}
