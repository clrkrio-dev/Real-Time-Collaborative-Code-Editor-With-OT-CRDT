import { useState } from 'react'
import './App.css'

function App() {
  const [chatMessage, setChatMessage] = useState('')
  const [messages, setMessages] = useState([
    { id: 1, user: 'Alex', time: '2:14 PM', text: 'Looks good!', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=40&h=40&q=80' },
    { id: 2, user: 'Jamie', time: '2:15 PM', text: "I'll add the styles.", avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=40&h=40&q=80' },
    { id: 3, user: 'You', time: '2:16 PM', text: 'Perfect! 👍', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=40&h=40&q=80' }
  ])

  const handleSendMessage = (e) => {
    e.preventDefault()
    if (!chatMessage.trim()) return
    const now = new Date()
    const timeStr = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
    setMessages([
      ...messages,
      {
        id: Date.now(),
        user: 'You',
        time: timeStr,
        text: chatMessage,
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=40&h=40&q=80'
      }
    ])
    setChatMessage('')
  }

  return (
    <div className="app-container">
      {/* Navbar */}
      <header className="navbar">
        <a href="#home" className="logo">
          <span className="logo-icon">&lt;/&gt;</span> CodeSync
        </a>
        <nav className="nav-links">
          <a href="#features" className="nav-link">Features</a>
          <a href="#how-it-works" className="nav-link">How It Works</a>
          <a href="#docs" className="nav-link">Docs</a>
        </nav>
        <div className="nav-actions">
          <a href="#login" className="btn-login">Log In</a>
          <a href="#get-started" className="btn-primary">
            Get Started <span style={{ marginLeft: '2px' }}>→</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <main className="hero-section">
        <div className="hero-content">
          <div className="badge">
            <span className="badge-dot"></span>
            Real-time Collaboration
          </div>
          <h1 className="hero-title">
            <span>Code together.</span>
            <span className="highlight">Build without</span>
            <span className="highlight">boundaries.</span>
          </h1>
          <p className="hero-subtitle">
            A real-time collaborative code editor powered by OT/CRDT technology for seamless, conflict-free synchronization.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary btn-pill btn-glow">
              Start coding for free <span style={{ fontSize: '1rem' }}>→</span>
            </button>
            <button className="btn-secondary">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style={{ verticalAlign: 'middle' }}>
                <path d="M8 5v14l11-7z" />
              </svg>
              Explore features
            </button>
          </div>
        </div>

        {/* Mockup Editor Window */}
        <div className="editor-window">
          <div className="editor-header">
            <div className="window-controls">
              <span className="dot red"></span>
              <span className="dot yellow"></span>
              <span className="dot green"></span>
            </div>
            <div className="editor-status">
              <span className="status-pill">
                <span className="status-dot green"></span> Live session
              </span>
              <span className="status-pill">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Synced
              </span>
              <div className="avatar-stack">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=40&h=40&q=80" alt="Alex" />
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=40&h=40&q=80" alt="Jamie" />
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=40&h=40&q=80" alt="You" />
                <div className="avatar-more">+1</div>
              </div>
            </div>
          </div>

          <div className="editor-body">
            {/* VS Code-style Sidebar Icons */}
            <div className="editor-sidebar-icons">
              <span className="sidebar-icon active">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <line x1="9" y1="3" x2="9" y2="21" />
                </svg>
              </span>
              <span className="sidebar-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </span>
              <span className="sidebar-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="18" cy="18" r="3" />
                  <circle cx="6" cy="6" r="3" />
                  <path d="M13 6h3a2 2 0 0 1 2 2v7" />
                  <line x1="6" y1="9" x2="6" y2="21" />
                </svg>
              </span>
              <span className="sidebar-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
              </span>
              <span className="sidebar-icon" style={{ marginTop: 'auto' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="3" />
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                </svg>
              </span>
            </div>

            {/* Explorer Panel */}
            <div className="file-explorer">
              <div className="explorer-title">Explorer</div>
              <div className="tree-node active">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
                <span>src</span>
              </div>
              <div className="tree-node indent active">
                <span style={{ color: '#3b82f6', fontSize: '0.65rem' }}>📄</span>
                <span>App.jsx</span>
              </div>
              <div className="tree-node indent">
                <span style={{ color: '#3b82f6', fontSize: '0.65rem' }}>📄</span>
                <span>index.js</span>
              </div>
              <div className="tree-node indent">
                <span style={{ color: '#3b82f6', fontSize: '0.65rem' }}>📄</span>
                <span>styles.css</span>
              </div>
              <div className="tree-node">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
                <span>public</span>
              </div>
              <div className="tree-node">
                <span style={{ color: '#eab308', fontSize: '0.65rem' }}>{`{}`}</span>
                <span>package.json</span>
              </div>
            </div>

            {/* Code Editor */}
            <div className="code-area">
              <div className="tabs-bar">
                <div className="tab">
                  <span style={{ color: '#3b82f6' }}>⚛</span> App.jsx <span className="tab-close">×</span>
                </div>
              </div>

              <div className="code-editor-content">
                <div className="code-line"><span className="line-number">1</span><span className="line-content"><span className="keyword">import</span> React <span className="keyword">from</span> <span className="string">'react'</span>;</span></div>
                <div className="code-line"><span className="line-number">2</span><span className="line-content"></span></div>
                <div className="code-line"><span className="line-number">3</span><span className="line-content"><span className="keyword">const</span> <span className="entity">App</span> = () =&gt; &#123;</span></div>
                <div className="code-line"><span className="line-number">4</span><span className="line-content">  <span className="keyword">return</span> (</span></div>
                <div className="code-line"><span className="line-number">5</span><span className="line-content">    &lt;<span className="tag">div</span> <span className="attr">className</span>=<span className="string">"container"</span>&gt;</span></div>
                <div className="code-line"><span className="line-number">6</span><span className="line-content">      &lt;<span className="tag">h1</span>&gt;CodeSync&lt;/<span className="tag">h1</span>&gt;</span></div>
                <div className="code-line"><span className="line-number">7</span><span className="line-content">      &lt;<span className="tag">p</span>&gt;Build together in real time!&lt;/<span className="tag">p</span>&gt;<span className="caret"></span></span></div>
                <div className="code-line"><span className="line-number">8</span><span className="line-content">    &lt;/<span className="tag">div</span>&gt;</span></div>
                <div className="code-line"><span className="line-number">9</span><span className="line-content">  );</span></div>
                <div className="code-line"><span className="line-number">10</span><span className="line-content">&#125;;</span></div>
                <div className="code-line"><span className="line-number">11</span><span className="line-content"></span></div>
                <div className="code-line"><span className="line-number">12</span><span className="line-content"><span className="keyword">export default</span> <span className="entity">App</span>;</span></div>

                {/* Floating Collaborative Cursors with Animation */}
                <div className="user-cursor cursor-alex" style={{ top: '32px', left: '200px', '--cursor-color': '#2563eb' }}>
                  <div className="cursor-pointer"></div>
                  <div className="cursor-tag">Alex</div>
                </div>

                <div className="user-cursor cursor-you" style={{ top: '120px', left: '105px', '--cursor-color': '#ec4899' }}>
                  <div className="cursor-pointer"></div>
                  <div className="cursor-tag">You</div>
                </div>
              </div>
            </div>

            {/* Chat Sidebar */}
            <div className="editor-chat">
              <div className="chat-header">
                <span>
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                  Chat
                </span>
                <span className="chat-close">×</span>
              </div>
              <div className="chat-messages">
                {messages.map((msg) => (
                  <div key={msg.id} className="chat-msg">
                    <img src={msg.avatar} alt={msg.user} className="chat-avatar" />
                    <div className="msg-content">
                      <div className="msg-meta">
                        <span className="msg-user">{msg.user}</span>
                        <span className="msg-time">{msg.time}</span>
                      </div>
                      <div className="msg-text">{msg.text}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="typing-indicator">
                <span className="typing-dots">
                  <span></span><span></span><span></span>
                </span>
                <span style={{ marginLeft: '4px' }}>Jamie is typing...</span>
              </div>
              <form className="chat-input-container" onSubmit={handleSendMessage}>
                <input
                  type="text"
                  placeholder="Type a message..."
                  className="chat-input"
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                />
                <button type="submit" className="chat-send-btn">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M2 21l21-9L2 3v7l15 2-15 2z" />
                  </svg>
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>

      {/* Features Section */}
      <section className="features-section" id="features">
        <div className="section-header">
          <h2 className="section-title">Everything you need to code together</h2>
          <p className="section-subtitle">Collaborate, communicate, and build faster with powerful features.</p>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon-wrapper icon-blue">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
            </div>
            <h3>Real-time Editing</h3>
            <p>See changes instantly as your teammates type.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon-wrapper icon-purple">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="18" cy="18" r="3" />
                <circle cx="6" cy="6" r="3" />
                <path d="M13 6h3a2 2 0 0 1 2 2v7" />
                <line x1="6" y1="9" x2="6" y2="21" />
              </svg>
            </div>
            <h3>OT / CRDT Sync</h3>
            <p>Merge concurrent edits without conflicts.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon-wrapper icon-emerald">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </div>
            <h3>Team Collaboration</h3>
            <p>Work together with your team in one workspace.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon-wrapper icon-amber">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                <polyline points="3 3 3 8 8 8" />
                <line x1="12" y1="7" x2="12" y2="12" />
                <line x1="12" y1="12" x2="16" y2="14" />
              </svg>
            </div>
            <h3>Version History</h3>
            <p>Track changes and restore previous versions.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-left">
          <div className="footer-logo">
            <span style={{ color: '#3b82f6' }}>&lt;/&gt;</span> CodeSync
          </div>
          <div className="footer-divider"></div>
          <div>Code together. Build better.</div>
        </div>

        <div className="footer-links">
          <a href="#product" className="footer-link">Product</a>
          <a href="#documentation" className="footer-link">Documentation</a>
          <a href="#privacy" className="footer-link">Privacy</a>
          <a href="#contact" className="footer-link">Contact</a>
        </div>

        <div className="footer-socials">
          <span className="social-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
            </svg>
          </span>
          <span className="social-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
            </svg>
          </span>
          <span className="social-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.871.508 9.388.508 9.388.508s7.517 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
          </span>
        </div>
      </footer>
    </div>
  )
}

export default App