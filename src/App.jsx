import { HashRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './shared/AuthContext'
import RequireRole from './shared/RequireRole'
import Login from './shared/Login'
import './App.css'

import StudentSidebar from './student/components/Sidebar'
import StudentDashboard from './student/pages/Dashboard'
import StudentProgress from './student/pages/Progress'
import StudentAttendance from './student/pages/Attendance'
import StudentPayment from './student/pages/Payment'
import StudentAssignments from './student/pages/Assignments'
import StudentQuizzes from './student/pages/Quizzes'

import { BatchProvider } from './teacher/data/BatchContext'
import TeacherSidebar from './teacher/components/Sidebar'
import TeacherDashboard from './teacher/pages/Dashboard'
import TeacherStudents from './teacher/pages/Students'
import TeacherAttendance from './teacher/pages/Attendance'
import TeacherAssignments from './teacher/pages/Assignments'
import TeacherQuizzes from './teacher/pages/Quizzes'
import TeacherFees from './teacher/pages/Fees'
import TeacherAnnouncements from './teacher/pages/Announcements'

function StudentShell() {
  return (
    <RequireRole allow="student">
      <div className="shell">
        <StudentSidebar />
        <main className="main">
          <Routes>
            <Route index element={<StudentDashboard />} />
            <Route path="progress" element={<StudentProgress />} />
            <Route path="attendance" element={<StudentAttendance />} />
            <Route path="payment" element={<StudentPayment />} />
            <Route path="assignments" element={<StudentAssignments />} />
            <Route path="quizzes" element={<StudentQuizzes />} />
          </Routes>
        </main>
      </div>
    </RequireRole>
  )
}

function TeacherShell() {
  return (
    <RequireRole allow="teacher">
      <BatchProvider>
        <div className="shell">
          <TeacherSidebar />
          <main className="main">
            <Routes>
              <Route index element={<TeacherDashboard />} />
              <Route path="students" element={<TeacherStudents />} />
              <Route path="attendance" element={<TeacherAttendance />} />
              <Route path="assignments" element={<TeacherAssignments />} />
              <Route path="quizzes" element={<TeacherQuizzes />} />
              <Route path="fees" element={<TeacherFees />} />
              <Route path="announcements" element={<TeacherAnnouncements />} />
            </Routes>
          </main>
        </div>
      </BatchProvider>
    </RequireRole>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/student/*" element={<StudentShell />} />
          <Route path="/teacher/*" element={<TeacherShell />} />
        </Routes>
      </HashRouter>
    </AuthProvider>
  )
}
