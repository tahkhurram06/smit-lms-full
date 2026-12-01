import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import { IconAttendance, IconCap, IconClock } from '../components/Icons'
import { student, scheduleDays, attendanceSummary, assignments, quizzes } from '../mockData'

const overallProgress = 84

export default function Dashboard() {
  const [tab, setTab] = useState('assignments')
  const attendancePct = Math.round((attendanceSummary.present / attendanceSummary.totalClasses) * 100)
  const submitted = assignments.filter((a) => a.status === 'approved')

  return (
    <>
      <PageHeader title="Dashboard" />

      <div className="ledger-row">
        <div className="ledger-card">
          <div>
            <div className="ledger-label">Attendance</div>
            <div className="ledger-value">{attendanceSummary.present}<small>/{attendanceSummary.totalClasses}</small></div>
          </div>
          <div className="ledger-icon" style={{ background: 'var(--gold-dim)', color: 'var(--gold)' }}>
            <IconClock style={{ width: 20, height: 20 }} />
          </div>
        </div>
        <div className="ledger-card">
          <div>
            <div className="ledger-label">Assignments submitted</div>
            <div className="ledger-value">16<small>/15</small></div>
          </div>
          <div className="ledger-icon" style={{ background: 'var(--green-dim)', color: 'var(--green)' }}>
            <IconCap style={{ width: 20, height: 20 }} />
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 18 }}>
        <div className="panel course-card">
          <div className="panel-head">
            <div className="course-name">{student.course}</div>
            <span className="pill pill-green">Enrolled</span>
          </div>

          <div className="timeblock-row">
            <span className="timeblock">Mon {student.classTime}</span>
            <span className="timeblock">Wed {student.classTime}</span>
            <span className="timeblock">Fri {student.classTime}</span>
          </div>

          <div className="progress-label-row">
            <span>Course progress</span>
            <span>{overallProgress}% completed</span>
          </div>
          <div className="bar-track">
            <div className="bar-fill" style={{ width: `${overallProgress}%`, background: 'var(--gold)' }} />
          </div>

          <div className="course-meta">
            <div className="meta-item">Batch<b>{student.batch}</b></div>
            <div className="meta-item">Roll no.<b>{student.roll}</b></div>
            <div className="meta-item">Campus<b>{student.campus}</b></div>
            <div className="meta-item">City<b>{student.city}</b></div>
          </div>
        </div>

        <div className="panel">
          <div className="panel-title" style={{ marginBottom: 14 }}>This week</div>
          <div className="schedule-strip">
            {scheduleDays.map((d) => (
              <div key={d.date} className={`schedule-day${d.active ? ' active' : ''}`}>
                <div className="d">{d.day}</div>
                <div className="n">{d.date}</div>
              </div>
            ))}
          </div>

          <div className="tab-row">
            {['assignments', 'quizzes', 'events'].map((t) => (
              <div key={t} className={`tab${tab === t ? ' active' : ''}`} onClick={() => setTab(t)}>
                {t[0].toUpperCase() + t.slice(1)}
              </div>
            ))}
          </div>

          {tab === 'assignments' && (
            submitted.length
              ? submitted.slice(0, 3).map((a) => (
                <div key={a.id} className="module-sub" style={{ padding: '6px 0' }}>{a.title}</div>
              ))
              : <div className="empty-note">No upcoming assignments</div>
          )}
          {tab === 'quizzes' && <div className="empty-note">No upcoming quizzes</div>}
          {tab === 'events' && <div className="empty-note">No upcoming events</div>}
        </div>
      </div>
    </>
  )
}
