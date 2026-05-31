import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

// Patient pages
import HomePage        from './pages/HomePage.jsx'
import Login           from './pages/Login.jsx'
import Register        from './pages/Register.jsx'
import Doctors         from './pages/Doctors.jsx'
import BookAppointment from './pages/BookAppointment.jsx'
import Dashboard       from './pages/Dashboard.jsx'

// Doctor pages
import DoctorLogin        from './pages/doctor/DoctorLogin.jsx'
import DoctorRegister     from './pages/doctor/DoctorRegister.jsx'
import DoctorDashboard    from './pages/doctor/DoctorDashboard.jsx'
import DoctorAppointments from './pages/doctor/DoctorAppointments.jsx'
import DoctorProfile      from './pages/doctor/DoctorProfile.jsx'

function PatientRoute({ children }) {
  const token = localStorage.getItem('token')
  if (!token) return <Navigate to="/login" replace />
  return children
}

function DoctorRoute({ children }) {
  const token = localStorage.getItem('doctorToken')
  if (!token) return <Navigate to="/doctor/login" replace />
  return children
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Patient auth */}
        <Route path="/login"    element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Patient protected */}
        <Route path="/"  element={<PatientRoute><HomePage /></PatientRoute>} />
        <Route path="/doctors" element={<PatientRoute><Doctors /></PatientRoute>} />
        <Route path="/book-appointment/:doctorId" element={<PatientRoute><BookAppointment /></PatientRoute>} />
        <Route path="/dashboard" element={<PatientRoute><Dashboard /></PatientRoute>} />

        {/* Doctor auth */}
        <Route path="/doctor/login"    element={<DoctorLogin />} />
        <Route path="/doctor/register" element={<DoctorRegister />} />

        {/* Doctor protected */}
        <Route path="/doctor/dashboard"    element={<DoctorRoute><DoctorDashboard /></DoctorRoute>} />
        <Route path="/doctor/appointments" element={<DoctorRoute><DoctorAppointments /></DoctorRoute>} />
        <Route path="/doctor/profile"      element={<DoctorRoute><DoctorProfile /></DoctorRoute>} />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
