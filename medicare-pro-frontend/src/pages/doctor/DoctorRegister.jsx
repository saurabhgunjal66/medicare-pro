import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

const SPECIALIZATIONS = [
  'Cardiologist','Dermatologist','Pediatrician','Orthopedic Surgeon',
  'General Physician','Neurologist','Gynecologist','ENT Specialist',
  'Ophthalmologist','Psychiatrist','Dentist','Urologist',
]

function DoctorRegister() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')
  const [success, setSuccess] = useState('')
  const [form, setForm] = useState({
    name: '', email: '', password: '', phone: '', address: '',
    specialization: '', experience: '', feesPerConsultation: '',
    timingStart: '09:00', timingEnd: '17:00', website: '',
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.password.length < 6) { setError('Password must be at least 6 characters.'); return }
    setLoading(true); setError(''); setSuccess('')
    try {
      const res = await axios.post('/api/v1/doctor/register', form)
      if (res.data.success) {
        setSuccess('Registration successful! Redirecting to login…')
        setTimeout(() => navigate('/doctor/login'), 1500)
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
    <div className="auth-wrapper" style={{ alignItems: 'flex-start' }}>
      <div className="auth-left" style={{ background: 'linear-gradient(135deg, #064e3b 0%, #059669 60%, #34d399 100%)', alignSelf: 'stretch' }}>
        <div className="auth-left-content">
          <span className="auth-left-icon">🏥</span>
          <h2>Join as a Doctor</h2>
          <p>Register your practice and start accepting patient appointments on MediCare Pro today.</p>
        </div>
      </div>

      <div className="auth-right" style={{ width: 560, alignItems: 'flex-start', overflowY: 'auto', maxHeight: '100vh', paddingTop: 40 }}>
        <div className="auth-logo-row">
          <div className="auth-logo-mark" style={{ background: 'linear-gradient(135deg, #059669, #047857)' }}>🏥</div>
          <div className="auth-logo-text">
            <div className="name">Medicare<span style={{ color: '#059669' }}>Pro</span></div>
            <div className="sub">Doctor Registration</div>
          </div>
        </div>

        <div className="auth-heading">
          <h3>Create Doctor Account</h3>
          <p>Fill in your professional details below</p>
        </div>

        {error   && <div className="alert alert-error">⚠️ {error}</div>}
        {success && <div className="alert alert-success">✅ {success}</div>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-section-label">Account Information</div>
          <div className="form-row-2">
            <div className="form-group">
              <label>Full Name</label>
              <input className="form-control" type="text" name="name"
                placeholder="Dr. John Doe" value={form.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input className="form-control" type="email" name="email"
                placeholder="doctor@example.com" value={form.email} onChange={handleChange} required />
            </div>
          </div>
          <div className="form-row-2">
            <div className="form-group">
              <label>Password</label>
              <input className="form-control" type="password" name="password"
                placeholder="Min. 6 characters" value={form.password} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input className="form-control" type="text" name="phone"
                placeholder="9876543210" value={form.phone} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-section-label" style={{ marginTop: 8 }}>Professional Information</div>
          <div className="form-row-2">
            <div className="form-group">
              <label>Specialization</label>
              <select className="form-control" name="specialization" value={form.specialization} onChange={handleChange} required>
                <option value="">Select specialization</option>
                {SPECIALIZATIONS.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Experience (years)</label>
              <input className="form-control" type="number" name="experience"
                placeholder="e.g. 10" min="0" value={form.experience} onChange={handleChange} required />
            </div>
          </div>
          <div className="form-row-2">
            <div className="form-group">
              <label>Consultation Fee (₹)</label>
              <input className="form-control" type="number" name="feesPerConsultation"
                placeholder="e.g. 500" min="0" value={form.feesPerConsultation} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Clinic / Hospital Address</label>
              <input className="form-control" type="text" name="address"
                placeholder="e.g. Apollo Hospital, Pune" value={form.address} onChange={handleChange} required />
            </div>
          </div>
          <div className="form-row-2">
            <div className="form-group">
              <label>Available From</label>
              <input className="form-control" type="time" name="timingStart" value={form.timingStart} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Available To</label>
              <input className="form-control" type="time" name="timingEnd" value={form.timingEnd} onChange={handleChange} required />
            </div>
          </div>
          <div className="form-group">
            <label>Website (optional)</label>
            <input className="form-control" type="text" name="website"
              placeholder="https://yourwebsite.com" value={form.website} onChange={handleChange} />
          </div>

          <button className="btn btn-full btn-lg" type="submit" disabled={loading} style={{ marginTop: 8, background: 'linear-gradient(135deg,#059669,#047857)', color: 'white' }}>
            {loading ? '⏳ Registering…' : 'Create Doctor Account →'}
          </button>
        </form>

        <div className="auth-footer-row" style={{ marginTop: 20 }}>
          Already registered? <Link to="/doctor/login">Sign in here</Link>
        </div>
        <div className="auth-divider" style={{ margin: '12px 0' }}>── or ──</div>
        <div className="auth-footer-row">
          Are you a patient? <Link to="/login">Patient login</Link>
        </div>
      </div>
    </div>
  )
}

export default DoctorRegister
