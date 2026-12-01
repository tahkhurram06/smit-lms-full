import PageHeader from '../components/PageHeader'
import { IconUsers, IconCap, IconWallet } from '../components/Icons'
import { scheduleDays, students, assignmentsToGrade, announcements } from '../data/mockData'
import { useBatch } from '../data/BatchContext'

export default function Dashboard() {
  const { batch } = useBatch()
  const batchStudents = students.filter((s) => s.batch === batch.id)
  const avgAttendance = batchStudents.length
    ? Math.round(batchStudents.reduce((s, st) => s + st.attendance, 0) / batchStudents.length)
    : 0
  const ungradedTotal = assignmentsToGrade
    .filter((a) => a.batch === batch.name)
    .reduce((s, a) => s + a.ungraded, 0)

  return (
    <>
      <PageHeader title="Dashboard" />

      <div className="ledger-row">
        <div className="ledger-card">
          <div>
            <div className="ledger-label">Students in {batch.name}</div>
            <div className="ledger-value">{batch.students}</div>
          </div>
          <div className="ledger-icon" style={{ background: 'var(--gold-dim)', color: 'var(--gold)' }}>
            <IconUsers style={{ width: 20, height: 20 }} />
          </div>
        </div>
        <div className="ledger-card">
          <div>
            <div className="ledger-label">Average attendance</div>
            <div className="ledger-value">{avgAttendance}<small>%</small></div>
          </div>
          <div className="ledger-icon" style={{ background: 'var(--green-dim)', color: 'var(--green)' }}>
            <IconCap style={{ width: 20, height: 20 }} />
          </div>
        </div>
        <div className="ledger-card">
          <div>
            <div className="ledger-label">Submissions to grade</div>
            <div className="ledger-value" style={{ color: ungradedTotal ? 'var(--coral)' : 'var(--text-bright)' }}>{ungradedTotal}</div>
          </div>
          <div className="ledger-icon" style={{ background: 'var(--coral-dim)', color: 'var(--coral)' }}>
            <IconWallet style={{ width: 20, height: 20 }} />
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 18 }}>
        <div className="panel">
          <div className="panel-head">
            <div className="course-name">{batch.course}</div>
            <span className="pill pill-gold">{batch.name}</span>
          </div>
          <div className="timeblock-row">
            {batch.schedule.map((d) => (
              <span key={d} className="timeblock">{d} {batch.time}</span>
            ))}
          </div>

          <div className="panel-title" style={{ marginBottom: 10 }}>Students needing attention</div>
          {batchStudents.filter((s) => s.attendance < 75 || s.pendingWork > 1).slice(0, 4).map((s) => (
            <div key={s.id} className="roster-row">
              <div className="roster-avatar">{s.name.split(' ').map((w) => w[0]).join('').slice(0, 2)}</div>
              <div style={{ flex: 1 }}>
                <div className="roster-name">{s.name}</div>
                <div className="roster-sub">Roll #{s.id}</div>
              </div>
              <div className="stat-chip" style={{ color: s.attendance < 75 ? 'var(--coral)' : 'var(--text-dim)' }}>
                Attendance<b>{s.attendance}%</b>
              </div>
              <div className="stat-chip">
                Pending<b>{s.pendingWork}</b>
              </div>
            </div>
          ))}
          {batchStudents.filter((s) => s.attendance < 75 || s.pendingWork > 1).length === 0 && (
            <div className="empty-note">Everyone in this batch is on track.</div>
          )}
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

          <div className="panel-title" style={{ margin: '18px 0 10px' }}>Latest announcement</div>
          {announcements[0] && (
            <div>
              <div className="roster-name" style={{ marginBottom: 4 }}>{announcements[0].title}</div>
              <div className="module-sub">{announcements[0].body}</div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
