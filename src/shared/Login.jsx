import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth, DEMO_ACCOUNTS } from './AuthContext'

export default function Login() {
  const [role, setRole] = useState('student')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const fillDemo = () => {
    setEmail(DEMO_ACCOUNTS[role].email)
    setPassword(DEMO_ACCOUNTS[role].password)
    setError('')
  }

  const submit = (e) => {
    e.preventDefault()
    setError('')
    login(role)
    navigate(role === 'student' ? '/student' : '/teacher')
  }

  return (
    <div className="login-screen">
      <div className="login-aside">
        <div className="login-aside-mark">S</div>
        <div>
          <h1 className="login-aside-title">Scholaris</h1>
          <p className="login-aside-sub">One gradebook for every seat in the room — students track their own progress, teachers run the whole batch.</p>
        </div>
        <ul className="login-aside-points">
          <li>Live attendance &amp; progress tracking</li>
          <li>Assignment and quiz grading in one place</li>
          <li>Fee status at a glance, per batch</li>
        </ul>
      </div>

      <div className="login-form-wrap">
        <div className="login-card">
          <div className="role-tabs">
            <button
              type="button"
              className={`role-tab${role === 'student' ? ' active' : ''}`}
              onClick={() => { setRole('student'); setError('') }}
            >
              I'm a Student
            </button>
            <button
              type="button"
              className={`role-tab${role === 'teacher' ? ' active' : ''}`}
              onClick={() => { setRole('teacher'); setError('') }}
            >
              I'm a Teacher
            </button>
          </div>

          <h2 className="login-heading">Sign in to continue</h2>
          <p className="login-sub">Use the demo {role} account below, or type your own — this is a preview build, so any input will log you in.</p>

          <form onSubmit={submit}>
            <label className="field-label">Email</label>
            <input
              className="field-input"
              type="email"
              placeholder={DEMO_ACCOUNTS[role].email}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <label className="field-label">Password</label>
            <input
              className="field-input"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {error && <div className="login-error">{error}</div>}

            <button type="submit" className="btn btn-primary login-submit">
              Continue as {role === 'student' ? 'Student' : 'Teacher'}
            </button>
          </form>

          <div className="demo-box">
            <div className="demo-box-head">
              <span>Demo {role} credentials</span>
              <button type="button" className="demo-fill-btn" onClick={fillDemo}>Autofill</button>
            </div>
            <div className="demo-row"><span>Email</span><code>{DEMO_ACCOUNTS[role].email}</code></div>
            <div className="demo-row"><span>Password</span><code>{DEMO_ACCOUNTS[role].password}</code></div>
          </div>
        </div>
      </div>
    </div>
  )
}
