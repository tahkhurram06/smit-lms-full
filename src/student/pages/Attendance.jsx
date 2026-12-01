import PageHeader from '../components/PageHeader'
import { attendanceSummary, attendanceLog } from '../mockData'

export default function Attendance() {
  const pct = Math.round((attendanceSummary.present / attendanceSummary.totalClasses) * 100)
  const low = pct < 75

  return (
    <>
      <PageHeader section="Attendance" title="Attendance" />

      <div className="ledger-row">
        <div className="ledger-card">
          <div><div className="ledger-label">Total classes</div><div className="ledger-value">{attendanceSummary.totalClasses}</div></div>
        </div>
        <div className="ledger-card">
          <div><div className="ledger-label">Present</div><div className="ledger-value" style={{ color: 'var(--green)' }}>{attendanceSummary.present}</div></div>
        </div>
        <div className="ledger-card">
          <div><div className="ledger-label">Leave</div><div className="ledger-value" style={{ color: 'var(--gold)' }}>{attendanceSummary.leave}</div></div>
        </div>
        <div className="ledger-card">
          <div><div className="ledger-label">Absent</div><div className="ledger-value" style={{ color: 'var(--coral)' }}>{attendanceSummary.absent}</div></div>
        </div>
      </div>

      <div className="panel">
        <div className="panel-head">
          <div className="panel-title">Overview</div>
          <div style={{ fontFamily: 'var(--display)', fontWeight: 600, color: low ? 'var(--coral)' : 'var(--green)' }}>{pct}%</div>
        </div>
        <div className="module-sub" style={{ marginBottom: 10 }}>
          {low ? 'Your attendance is below 75%. Please improve.' : 'Your attendance is in good standing.'}
        </div>
        <div className="bar-track">
          <div className="bar-fill" style={{ width: `${pct}%`, background: low ? 'var(--coral)' : 'var(--green)' }} />
        </div>
      </div>

      <div className="panel">
        <div className="panel-title" style={{ marginBottom: 10 }}>November 2026</div>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr><th>Class</th><th>Date</th><th>Status</th></tr>
            </thead>
            <tbody>
              {attendanceLog.map((row, i) => (
                <tr key={row.id} className={`row-accent ${row.status}`}>
                  <td className="strong">{i + 1}</td>
                  <td>{row.date}</td>
                  <td>
                    <span className={`pill ${row.status === 'present' ? 'pill-green' : row.status === 'leave' ? 'pill-gold' : 'pill-coral'}`}>
                      {row.status.toUpperCase()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
