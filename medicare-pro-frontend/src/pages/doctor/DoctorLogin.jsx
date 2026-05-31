import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

function DoctorLogin() {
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
      const res = await axios.post('/api/v1/doctor/login', form)
      //const res = await axios.post('/api/v1/user/login', form)
      if (res.data.success) {
        const payload = JSON.parse(atob(res.data.token.split('.')[1]))
        //if (payload.role !== 'doctor')
        if (payload.role !== 'DOCTOR'){
          setError('This is not a doctor account. Please use patient login.')
          setLoading(false)
          return
        }
        localStorage.setItem('doctorToken', res.data.token)
        setSuccess('Login successful! Redirecting…')
        setTimeout(() => navigate('/doctor/dashboard'), 900)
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
      <div className="auth-left" style={{ background: 'linear-gradient(135deg, #064e3b 0%, #059669 60%, #34d399 100%)' }}>
        <div className="auth-left-content">
          <span className="auth-left-icon">🩺</span>
          <h2>Doctor Portal</h2>
          <p>Manage your appointments, track patients, and grow your practice with MediCare Pro.</p>
          <div className="auth-features">
            {[
              { icon: '📋', text: 'Manage appointments' },
              { icon: '✅', text: 'Approve / reject requests' },
              { icon: '👤', text: 'Professional profile' },
              { icon: '📊', text: 'Dashboard overview' },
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
          <div className="auth-logo-mark" style={{ background: 'linear-gradient(135deg, #059669, #047857)' }}>🏥</div>
          <div className="auth-logo-text">
            <div className="name">Medicare<span style={{ color: '#059669' }}>Pro</span></div>
            <div className="sub">Doctor Portal</div>
          </div>
        </div>

        <div className="auth-heading">
          <h3>Doctor Login</h3>
          <p>Sign in to manage your appointments</p>
        </div>

        <div className="alert" style={{ background: '#f0fdf4', border: '1px solid #a7f3d0', color: '#065f46', marginBottom: 20 }}>
          👨‍⚕️ Use your registered doctor credentials
        </div>

        {error   && <div className="alert alert-error">⚠️ {error}</div>}
        {success && <div className="alert alert-success">✅ {success}</div>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email Address</label>
            <input className="form-control" type="email" name="email"
              placeholder="doctor@example.com" value={form.email}
              onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input className="form-control" type="password" name="password"
              placeholder="Enter your password" value={form.password}
              onChange={handleChange} required />
          </div>
          <button className="btn btn-full btn-lg" type="submit" disabled={loading}
            style={{ background: 'linear-gradient(135deg,#059669,#047857)', color: 'white', boxShadow: '0 2px 8px rgba(5,150,105,0.35)' }}>
            {loading ? '⏳ Signing in…' : 'Sign In as Doctor →'}
          </button>
        </form>

        <div className="auth-footer-row" style={{ marginTop: 20 }}>
          New doctor? <Link to="/doctor/register">Register here</Link>
        </div>
        <div className="auth-divider" style={{ margin: '12px 0' }}>── or ──</div>
        <div className="auth-footer-row">
          Are you a patient? <Link to="/login">Patient login</Link>
        </div>
      </div>
    </div>
  )
}

export default DoctorLogin
