import { useState } from 'react'
import { Logo } from '../components/Common/Icon.jsx'

export default function Login({ onBack, onEnter }) {
  const [showPassword, setShowPassword] = useState(false)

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
        <form className="login-card" onSubmit={submit}>
          <h1>Log in</h1>
          <p className="login-note">Demo sign-in: nothing is sent or checked against an account. Do not use a real password.</p>

          <label>
            Display name
            <input name="displayName" />
          </label>
          <label>
            Email
            <input name="email" type="email" />
          </label>
          <label>
            Password
            <span className="password-wrap">
              <input name="password" type={showPassword ? 'text' : 'password'} />
              <button type="button" onClick={() => setShowPassword((shown) => !shown)}>
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </span>
          </label>

          <button className="enter-editor" type="submit">Enter editor</button>
        </form>
      </main>
    </div>
  )
}
