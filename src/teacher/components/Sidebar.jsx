import { NavLink, useNavigate } from 'react-router-dom'
import { teacher } from '../data/mockData'
import { useAuth } from '../../shared/AuthContext'
import {
  IconDashboard, IconUsers, IconAttendance, IconAssignment, IconQuiz, IconWallet, IconMegaphone,
} from './Icons'

const links = [
  { to: '/teacher', label: 'Dashboard', icon: IconDashboard, end: true },
  { to: '/teacher/students', label: 'Students', icon: IconUsers },
  { to: '/teacher/attendance', label: 'Attendance', icon: IconAttendance },
  { to: '/teacher/assignments', label: 'Assignments', icon: IconAssignment },
  { to: '/teacher/quizzes', label: 'Quizzes', icon: IconQuiz },
  { to: '/teacher/fees', label: 'Fees', icon: IconWallet },
  { to: '/teacher/announcements', label: 'Announcements', icon: IconMegaphone },
]

export default function Sidebar() {
  const initials = teacher.name.replace('Sir ', '').split(' ').map((w) => w[0]).join('').slice(0, 2)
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
          <span>Teacher Panel</span>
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
          <div className="sidebar-footer-name">{teacher.name}</div>
          <div className="sidebar-footer-role">{teacher.designation}</div>
          <div className="logout-link" onClick={handleLogout}>Sign out</div>
        </div>
      </div>
    </aside>
  )
}
