import { useState, useEffect } from 'react'
import axios from 'axios'
import DoctorNavbar from '../../components/DoctorNavbar.jsx'

function DoctorAppointments() {
  const [doctor,       setDoctor]       = useState(null)
  const [appointments, setAppointments] = useState([])
  const [loading,      setLoading]      = useState(true)
  const [filter,       setFilter]       = useState('all')
  const [updating,     setUpdating]     = useState('')
  const [message,      setMessage]      = useState({ text: '', type: '' })

  const token   = localStorage.getItem('doctorToken')
  const headers = { Authorization: `Bearer ${token}` }

  useEffect(() => { fetchData() }, [])

  const fetchData = async () => {
    try {
      const [profileRes, apptRes] = await Promise.all([
        axios.get('/api/v1/doctor/doctor-info/profile',      { headers }),
        axios.get('/api/v1/doctor/doctor-info/appointments', { headers }),
      ])
      if (profileRes.data.success) setDoctor(profileRes.data.data)
      if (apptRes.data.success)    setAppointments(apptRes.data.data)
    } catch {}
    finally { setLoading(false) }
  }

  const handleStatus = async (appointmentId, status) => {
    setUpdating(appointmentId); setMessage({ text: '', type: '' })
    try {
      const res = await axios.post(
        '/api/v1/doctor/doctor-info/update-status',
        { appointmentId, status },
        { headers }
      )
      if (res.data.success) {
        setMessage({ text: res.data.message, type: 'success' })
        setAppointments(prev => prev.map(a => a._id === appointmentId ? { ...a, status } : a))
      } else {
        setMessage({ text: res.data.message, type: 'error' })
      }
    } catch {
      setMessage({ text: 'Something went wrong.', type: 'error' })
    } finally {
      setUpdating('')
    }
  }

  const filtered = filter === 'all' ? appointments : appointments.filter(a => a.status === filter)
  const count    = (f) => f === 'all' ? appointments.length : appointments.filter(a => a.status === f).length

  if (loading) return (
    <div className="loading-screen"><div className="spinner" /><p>Loading appointments…</p></div>
  )

  return (
    <div className="page-wrapper">
      <DoctorNavbar doctor={doctor} />
      <div className="main-content">
        <div className="page-header">
          <h1>Patient Appointments</h1>
          <p>Approve or reject appointment requests from patients</p>
        </div>

        {message.text && (
          <div className={`alert alert-${message.type}`} style={{ marginBottom: 20 }}>
            {message.type === 'success' ? '✅' : '⚠️'} {message.text}
          </div>
        )}

        <div className="filter-tabs">
          {['all', 'pending', 'approved', 'rejected'].map(f => (
            <button key={f} className={`filter-tab ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
              {f === 'all' ? `All (${count('all')})` : `${f.charAt(0).toUpperCase() + f.slice(1)} (${count(f)})`}
            </button>
          ))}
        </div>

        <div className="card">
          <div className="card-body" style={{ padding: 0 }}>
            {filtered.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📅</div>
                <h4>No appointments found</h4>
                <p>{filter === 'all' ? 'No patients have booked with you yet.' : `No ${filter} appointments.`}</p>
              </div>
            ) : (
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Patient</th>
                      <th>Email</th>
                      <th>Date</th>
                      <th>Time</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((appt, i) => (
                      <tr key={appt._id}>
                        <td style={{ color: 'var(--text-light)' }}>{i + 1}</td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <div style={{
                              width: 32, height: 32, borderRadius: '50%',
                              background: 'var(--primary-light)',
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                              fontSize: 13, flexShrink: 0,
                            }}>
                              {appt.userInfo?.name?.[0]?.toUpperCase() ?? '?'}
                            </div>
                            <strong>{appt.userInfo?.name}</strong>
                          </div>
                        </td>
                        <td style={{ color: 'var(--text-mid)' }}>{appt.userInfo?.email}</td>
                        <td>{appt.date}</td>
                        <td>{appt.time}</td>
                        <td><span className={`badge badge-${appt.status}`}>{appt.status}</span></td>
                        <td>
                          {appt.status === 'pending' ? (
                            <div className="action-row">
                              <button className="action-approve"
                                onClick={() => handleStatus(appt._id, 'approved')}
                                disabled={updating === appt._id}>
                                {updating === appt._id ? '…' : '✓ Approve'}
                              </button>
                              <button className="action-reject"
                                onClick={() => handleStatus(appt._id, 'rejected')}
                                disabled={updating === appt._id}>
                                {updating === appt._id ? '…' : '✗ Reject'}
                              </button>
                            </div>
                          ) : (
                            <span style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>—</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default DoctorAppointments
