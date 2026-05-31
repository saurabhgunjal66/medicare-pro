import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import DoctorNavbar from '../../components/DoctorNavbar.jsx'

function DoctorDashboard() {
  const [doctor,  setDoctor]  = useState(null)
  const [stats,   setStats]   = useState({ total: 0, pending: 0, approved: 0, rejected: 0 })
  const [recent,  setRecent]  = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token = localStorage.getItem('doctorToken')
        const res = await axios.get('/api/v1/doctor/doctor-info/dashboard', {
          headers: { Authorization: `Bearer ${token}` },
        })
        if (res.data.success) {
          setDoctor(res.data.data.doctor)
          setStats(res.data.data.stats)
          setRecent(res.data.data.appointments)
        }
      } catch {}
      finally { setLoading(false) }
    }
    fetchDashboard()
  }, [])

  if (loading) return (
    <div className="loading-screen"><div className="spinner" /><p>Loading dashboard…</p></div>
  )

  return (
    <div className="page-wrapper">
      <DoctorNavbar doctor={doctor} />
      <div className="main-content">

        {/* Hero */}
        <div className="hero" style={{ background: 'linear-gradient(135deg, #064e3b 0%, #059669 60%, #34d399 100%)' }}>
          <div className="hero-content">
            <h1>Welcome back,<br />Dr. {doctor?.firstName} 👋</h1>
            <p>
              {doctor?.specialization} · {doctor?.experience} years experience<br />
              📍 {doctor?.address}
            </p>
            <Link to="/doctor/appointments" className="btn btn-lg">
              View Appointments →
            </Link>
          </div>
          <div className="hero-graphic">🩺</div>
        </div>

        {/* Stats */}
        <div className="stats-grid">
          {[
            { icon: '📋', color: 'blue',   value: stats.total,    label: 'Total Appointments' },
            { icon: '⏳', color: 'orange', value: stats.pending,  label: 'Pending' },
            { icon: '✅', color: 'green',  value: stats.approved, label: 'Approved' },
            { icon: '❌', color: 'red',    value: stats.rejected, label: 'Rejected' },
          ].map(s => (
            <div className="stat-card" key={s.label}>
              <div className={`stat-icon ${s.color}`}>{s.icon}</div>
              <div className="stat-info">
                <h4>{s.value}</h4>
                <p>{s.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Recent */}
        <div className="card">
          <div className="card-header">
            <h3>Recent Appointments</h3>
            <Link to="/doctor/appointments" className="btn btn-ghost btn-sm">View All →</Link>
          </div>
          <div className="card-body" style={{ padding: 0 }}>
            {recent.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📅</div>
                <h4>No appointments yet</h4>
                <p>Patients will appear here once they book with you</p>
              </div>
            ) : (
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr><th>Patient</th><th>Date</th><th>Time</th><th>Status</th></tr>
                  </thead>
                  <tbody>
                    {recent.map(appt => (
                      <tr key={appt._id}>
                        <td><strong>{appt.userInfo?.name}</strong></td>
                        <td>{appt.date}</td>
                        <td>{appt.time}</td>
                        <td><span className={`badge badge-${appt.status}`}>{appt.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Quick info */}
        <div className="card">
          <div className="card-header"><h3>Your Practice Info</h3></div>
          <div className="card-body">
            <div className="profile-fields-grid">
              {[
                { label: 'Specialization',    value: doctor?.specialization },
                { label: 'Experience',        value: `${doctor?.experience} years` },
                { label: 'Consultation Fee',  value: `₹${doctor?.feesPerConsultation}` },
                { label: 'Available Hours',   value: `${doctor?.timings?.start} – ${doctor?.timings?.end}` },
                { label: 'Phone',             value: doctor?.phone },
                { label: 'Address',           value: doctor?.address },
              ].map(item => (
                <div className="profile-field" key={item.label}>
                  <div className="label">{item.label}</div>
                  <div className="value">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DoctorDashboard
