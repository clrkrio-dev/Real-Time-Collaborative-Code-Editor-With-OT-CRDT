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

  if (user) return <Navigate to="/app/dashboard" replace />;
  const destination = location.state?.from ?? '/app/dashboard';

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
            <div className="login__preview-bar"><i /><i /><i /></div>
            <div className="login__preview-lines"><i /><i /><i /><i /><i /><i /></div>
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

          <p className="login__note">Sign-in is limited to the demo account in this build.</p>
        </form>
      </main>
    </div>
  );
}
