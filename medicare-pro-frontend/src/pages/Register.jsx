import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

function Register() {
  const navigate = useNavigate()
  const [form, setForm]       = useState({ name: '', email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')
  const [success, setSuccess] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.password.length < 6) { setError('Password must be at least 6 characters.'); return }
    setLoading(true); setError(''); setSuccess('')
    try {
      const res = await axios.post('/api/v1/user/register', form)
      if (res.data.success) {
        setSuccess('Account created! Redirecting to login…')
        setTimeout(() => navigate('/login'), 1200)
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
      <div className="auth-left">
        <div className="auth-left-content">
          <span className="auth-left-icon">💙</span>
          <h2>Join MediCare Pro</h2>
          <p>Create your free account and start booking doctor appointments instantly.</p>
          <div className="auth-features">
            {[
              { icon: '🆓', text: 'Free to register' },
              { icon: '📅', text: 'Book in minutes' },
              { icon: '🔔', text: 'Appointment reminders' },
              { icon: '📋', text: 'Track your history' },
            ].map(f => (
              <div className="auth-feature-item" key={f.text}>
                <span>{f.icon}</span><p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-logo-row">
          <div className="auth-logo-mark">🏥</div>
          <div className="auth-logo-text">
            <div className="name">Medicare<span>Pro</span></div>
            <div className="sub">Health Portal</div>
          </div>
        </div>

        <div className="auth-heading">
          <h3>Create an account</h3>
          <p>Join us to book doctor appointments easily</p>
        </div>

        {error   && <div className="alert alert-error">⚠️ {error}</div>}
        {success && <div className="alert alert-success">✅ {success}</div>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input className="form-control" type="text" name="name"
              placeholder="John Doe" value={form.name}
              onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input className="form-control" type="email" name="email"
              placeholder="you@example.com" value={form.email}
              onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input className="form-control" type="password" name="password"
              placeholder="Min. 6 characters" value={form.password}
              onChange={handleChange} required />
          </div>
          <button className="btn btn-primary btn-full btn-lg" type="submit" disabled={loading}>
            {loading ? '⏳ Creating account…' : 'Create Account →'}
          </button>
        </form>

        <div className="auth-footer-row" style={{ marginTop: 20 }}>
          Already have an account? <Link to="/login">Sign in here</Link>
        </div>
      </div>
    </div>
  )
}

export default Register
