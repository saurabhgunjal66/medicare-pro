import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

function Login() {
  const navigate = useNavigate()
  const [form, setForm]       = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')
  const [success, setSuccess] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true); setError(''); setSuccess('')
    try {
      const res = await axios.post('/api/v1/user/login', form)
      if (res.data.success) {
        localStorage.setItem('token', res.data.token)
        setSuccess('Login successful! Redirecting…')
        setTimeout(() => navigate('/'), 900)
      } else {
        setError(res.data.message)
      }
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-wrapper">
      {/* Left panel */}
      <div className="auth-left">
        <div className="auth-left-content">
          <span className="auth-left-icon">🩺</span>
          <h2>Your Health,<br />Our Priority</h2>
          <p>Book appointments with trusted doctors in minutes and manage your health journey all in one place.</p>

          <div className="auth-features">
            {[
              { icon: '🔒', text: 'Secure & Private' },
              { icon: '⚡', text: 'Instant Booking' },
              { icon: '👨‍⚕️', text: 'Verified Doctors' },
              { icon: '📱', text: 'Easy to Use' },
            ].map(f => (
              <div className="auth-feature-item" key={f.text}>
                <span>{f.icon}</span>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="auth-right">
        <div className="auth-logo-row">
          <div className="auth-logo-mark">🏥</div>
          <div className="auth-logo-text">
            <div className="name">Medicare<span>Pro</span></div>
            <div className="sub">Health Portal</div>
          </div>
        </div>

        <div className="auth-heading">
          <h3>Welcome back</h3>
          <p>Sign in to manage your appointments</p>
        </div>

        {error   && <div className="alert alert-error">⚠️ {error}</div>}
        {success && <div className="alert alert-success">✅ {success}</div>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email Address</label>
            <input className="form-control" type="email" name="email"
              placeholder="you@example.com" value={form.email}
              onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input className="form-control" type="password" name="password"
              placeholder="Enter your password" value={form.password}
              onChange={handleChange} required />
          </div>
          <button className="btn btn-primary btn-full btn-lg" type="submit" disabled={loading}>
            {loading ? '⏳ Signing in…' : 'Sign In →'}
          </button>
        </form>

        <div className="auth-footer-row" style={{ marginTop: 20 }}>
          Don't have an account? <Link to="/register">Create one here</Link>
        </div>
        <div className="auth-divider" style={{ margin: '16px 0' }}>
          ── or ──
        </div>
        <div className="auth-footer-row">
          Are you a doctor? <Link to="/doctor/login">Doctor login</Link>
        </div>
      </div>
    </div>
  )
}

export default Login
