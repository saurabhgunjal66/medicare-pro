import { Link, useNavigate, useLocation } from 'react-router-dom'

function DoctorNavbar({ doctor }) {
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogout = () => {
    localStorage.removeItem('doctorToken')
    navigate('/doctor/login')
  }

  const isActive = (path) => location.pathname === path

  const fullName = doctor
    ? `Dr. ${doctor.firstName} ${doctor.lastName}`
    : 'Doctor'

  const initials = doctor
    ? `${doctor.firstName?.[0] ?? ''}${doctor.lastName?.[0] ?? ''}`.toUpperCase()
    : 'DR'

  return (
    <nav className="navbar">
      <Link to="/doctor/dashboard" className="navbar-brand">
        <div className="logo-mark" style={{ background: 'linear-gradient(135deg, #059669, #047857)' }}>🏥</div>
        <div>
          <div className="brand-name">
            Medicare<span style={{ color: '#059669' }}>Pro</span>
          </div>
          <div className="brand-tag">Doctor Portal</div>
        </div>
      </Link>

      <ul className="navbar-links">
        <li>
          <Link to="/doctor/dashboard" className={isActive('/doctor/dashboard') ? 'active' : ''}>
            🏠 Dashboard
          </Link>
        </li>
        <li>
          <Link to="/doctor/appointments" className={isActive('/doctor/appointments') ? 'active' : ''}>
            📋 Appointments
          </Link>
        </li>
        <li>
          <Link to="/doctor/profile" className={isActive('/doctor/profile') ? 'active' : ''}>
            👤 Profile
          </Link>
        </li>
      </ul>

      <div className="navbar-user">
        <span className="doctor-badge">Doctor</span>
        <div className="user-pill">
          <div className="user-avatar" style={{ background: '#059669' }}>{initials}</div>
          <span className="name">{doctor?.firstName}</span>
        </div>
        <button className="logout-btn" onClick={handleLogout}>Sign Out</button>
      </div>
    </nav>
  )
}

export default DoctorNavbar
