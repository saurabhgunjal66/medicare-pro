import { useState, useEffect } from 'react'
import axios from 'axios'
import DoctorNavbar from '../../components/DoctorNavbar.jsx'

function DoctorProfile() {
  const [doctor,  setDoctor]  = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('doctorToken')
        const res = await axios.get('/api/v1/doctor/doctor-info/profile', {
          headers: { Authorization: `Bearer ${token}` },
        })
        if (res.data.success) setDoctor(res.data.data)
      } catch {}
      finally { setLoading(false) }
    }
    fetchProfile()
  }, [])

  if (loading) return (
    <div className="loading-screen"><div className="spinner" /><p>Loading profile…</p></div>
  )

  const fields = [
    { label: 'First Name',        value: doctor?.firstName },
    { label: 'Last Name',         value: doctor?.lastName },
    { label: 'Email',             value: doctor?.email },
    { label: 'Phone',             value: doctor?.phone },
    { label: 'Specialization',    value: doctor?.specialization },
    { label: 'Experience',        value: `${doctor?.experience} years` },
    { label: 'Consultation Fee',  value: `₹${doctor?.feesPerConsultation}` },
    { label: 'Address',           value: doctor?.address },
    { label: 'Available Timings', value: `${doctor?.timings?.start} – ${doctor?.timings?.end}` },
    { label: 'Website',           value: doctor?.website || '—' },
    { label: 'Account Status',    value: doctor?.status },
  ]

  return (
    <div className="page-wrapper">
      <DoctorNavbar doctor={doctor} />
      <div className="main-content">
        <div className="page-header">
          <h1>My Profile</h1>
          <p>Your professional information visible to patients</p>
        </div>

        <div className="card" style={{ maxWidth: 720 }}>
          {/* Profile hero */}
          <div className="profile-hero">
            <div className="profile-avatar-lg">👨‍⚕️</div>
            <div className="profile-hero-info">
              <h2>Dr. {doctor?.firstName} {doctor?.lastName}</h2>
              <p>{doctor?.specialization} · {doctor?.experience} years experience</p>
              <span className="profile-status">{doctor?.status?.toUpperCase()}</span>
            </div>
          </div>

          <div className="card-body">
            <div className="profile-fields-grid">
              {fields.map(f => (
                <div className="profile-field" key={f.label}>
                  <div className="label">{f.label}</div>
                  <div className="value">{f.value}</div>
                </div>
              ))}
            </div>

            <p style={{ marginTop: 24, fontSize: '0.83rem', color: 'var(--text-light)' }}>
              ℹ️ To update your profile information, please contact support.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DoctorProfile
