import { NavLink, useNavigate } from 'react-router-dom'
import { student } from '../mockData'
import { useAuth } from '../../shared/AuthContext'
import {
  IconDashboard, IconProgress, IconAttendance, IconPayment, IconAssignment, IconQuiz,
} from './Icons'

const links = [
  { to: '/student', label: 'Dashboard', icon: IconDashboard, end: true },
  { to: '/student/progress', label: 'Progress', icon: IconProgress },
  { to: '/student/attendance', label: 'Attendance', icon: IconAttendance },
  { to: '/student/payment', label: 'Payment', icon: IconPayment },
  { to: '/student/assignments', label: 'Assignments', icon: IconAssignment },
  { to: '/student/quizzes', label: 'Quizzes', icon: IconQuiz },
]

export default function Sidebar() {
  const initials = student.name.split(' ').map((w) => w[0]).join('').slice(0, 2)
  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/', { replace: true })
  }

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">S</div>
        <div className="brand-text">
          Scholaris
          <span>Student Panel</span>
        </div>
      </div>

      <nav className="nav">
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
          >
            <Icon className="nav-icon" />
            <span className="label">{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="avatar">{initials}</div>
        <div>
          <div className="sidebar-footer-name">{student.name}</div>
          <div className="sidebar-footer-role">Roll #{student.roll}</div>
          <div className="logout-link" onClick={handleLogout}>Sign out</div>
        </div>
      </div>
    </aside>
  )
}
