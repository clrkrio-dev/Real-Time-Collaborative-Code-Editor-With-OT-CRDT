import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import Brand from '../components/ui/Brand.jsx';
import Button from '../components/ui/Button.jsx';
import Icon from '../components/ui/Icon.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import '../styles/login.css';

export default function LoginPage() {
  const { user, login, loginDemo } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to="/app/editor" replace />;
  const destination = location.state?.from ?? '/app/editor';

  async function submit(e) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await login({ email: email.trim(), password, remember });
      navigate(destination, { replace: true });
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  function demo() {
    loginDemo();
    navigate(destination, { replace: true });
  }

  return (
    <div className="login">
      <aside className="login__hero">
        <Brand />
        <div>
          <div className="login__pitch">
            <h1>Write code together, in real time.</h1>
            <p>Live cursors, conflict-free merging, team chat and full version history in one workspace.</p>
          </div>

          <div className="login__preview" aria-hidden="true">
            <div className="login__preview-bar">
              <div className="login__preview-dots">
                <i /><i /><i />
              </div>
              <div className="login__preview-tabs">
                <span className="is-active">App.jsx</span>
                <span>utils.ts</span>
              </div>
              <div className="login__preview-status">
                <i className="live-dot" />
                <span>2 online</span>
              </div>
            </div>

            <div className="login__preview-body">
              <div className="login__preview-sidebar">
                <i className="is-active" />
                <i />
                <i />
                <i />
              </div>

              <div className="login__preview-code">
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
        </div>

        <div className="login__feats">
          <span><Icon name="check" size={14} stroke={2.6} />Conflict-free sync</span>
          <span><Icon name="check" size={14} stroke={2.6} />Per-user cursors</span>
          <span><Icon name="check" size={14} stroke={2.6} />Restore any version</span>
        </div>
      </aside>

      <main className="login__panel">
        <form className="login__card" onSubmit={submit} noValidate>
          <h2>Welcome back</h2>
          <p>Sign in to join your team’s live session.</p>

          {error && <div className="login__error" role="alert">{error}</div>}

          <div className="login__field">
            <label htmlFor="email">Email</label>
            <div className="login__input">
              <Icon name="mail" size={16} />
              <input id="email" type="email" autoComplete="email" placeholder="you@company.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
          </div>

          <div className="login__field">
            <label htmlFor="password">Password</label>
            <div className="login__input">
              <Icon name="lock" size={16} />
              <input id="password" type={show ? 'text' : 'password'} autoComplete="current-password" placeholder="At least 6 characters" value={password} onChange={(e) => setPassword(e.target.value)} />
              <button type="button" className="login__eye" aria-label={show ? 'Hide password' : 'Show password'} onClick={() => setShow((s) => !s)}>
                <Icon name={show ? 'eyeOff' : 'eye'} size={16} />
              </button>
            </div>
          </div>

          <div className="login__row">
            <label><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />Remember me</label>
          </div>

          <Button type="submit" size="lg" block loading={busy}>{busy ? 'Signing in…' : 'Sign in'}</Button>

          <div className="login__or">or</div>
          <Button variant="ghost" size="lg" block icon="bolt" onClick={demo}>Continue as demo user</Button>

          <p className="login__note">Use demo@collabcode.dev with any password of at least 6 characters, or continue as demo user.</p>
        </form>
      </main>
    </div>
  );
}