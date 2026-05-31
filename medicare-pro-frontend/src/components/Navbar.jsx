import { Link, useNavigate, useLocation } from 'react-router-dom'

function Navbar({ user }) {
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

  const isActive = (path) => location.pathname === path

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : '?'

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <div className="logo-mark">🏥</div>
        <div>
          <div className="brand-name">
            Medicare<span>Pro</span>
          </div>
          <div className="brand-tag">Health Portal</div>
        </div>
      </Link>

      <ul className="navbar-links">
        <li>
          <Link to="/" className={isActive('/') ? 'active' : ''}>
            🏠 Home
          </Link>
        </li>
        <li>
          <Link to="/doctors" className={isActive('/doctors') ? 'active' : ''}>
            👨‍⚕️ Find Doctors
          </Link>
        </li>
        <li>
          <Link to="/dashboard" className={isActive('/dashboard') ? 'active' : ''}>
            📋 Appointments
          </Link>
        </li>
      </ul>

      <div className="navbar-user">
        {user && (
          <div className="user-pill">
            <div className="user-avatar">{initials}</div>
            <span className="name">{user.name?.split(' ')[0]}</span>
          </div>
        )}
        <button className="logout-btn" onClick={handleLogout}>
          Sign Out
        </button>
      </div>
    </nav>
  )
}

export default Navbar
