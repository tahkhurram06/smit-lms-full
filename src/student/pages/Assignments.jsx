import PageHeader from '../components/PageHeader'
import { IconEye, IconUpload, IconEdit } from '../components/Icons'
import { assignments } from '../mockData'

const statusMap = {
  approved: { label: 'APPROVED', pill: 'pill-green' },
  late: { label: 'LATE SUBMITTED', pill: 'pill-gold' },
  closed: { label: 'NOT SUBMITTED', pill: 'pill-coral' },
}

export default function Assignments() {
  const submitted = assignments.filter((a) => a.status !== 'closed').length
  const pending = assignments.length - submitted

  return (
    <>
      <PageHeader section="Assignment" title="Assignments" />

      <div className="ledger-row">
        <div className="ledger-card"><div><div className="ledger-label">Assigned</div><div className="ledger-value">{assignments.length}</div></div></div>
        <div className="ledger-card"><div><div className="ledger-label">Submitted</div><div className="ledger-value" style={{ color: 'var(--green)' }}>{submitted}</div></div></div>
        <div className="ledger-card"><div><div className="ledger-label">Pending</div><div className="ledger-value" style={{ color: 'var(--gold)' }}>{pending}</div></div></div>
      </div>

      <div className="panel">
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr><th>Assignment</th><th>Topics</th><th>Due date</th><th>Status</th><th>Action</th></tr>
            </thead>
            <tbody>
              {assignments.map((a) => {
                const s = statusMap[a.status]
                return (
                  <tr key={a.id}>
                    <td className="strong">
                      {a.title}
                      {a.tag && <span className="pill pill-gold" style={{ marginLeft: 8 }}>{a.tag}</span>}
                    </td>
                    <td>{a.topics ? `${a.topics} topics` : '—'}</td>
                    <td>{a.due}</td>
                    <td>
                      <span className={`pill ${s.pill}`}>{s.label}</span>
                      {a.status === 'closed' && <div className="closed-note">Submissions closed</div>}
                    </td>
                    <td>
                      <div className="action-icons">
                        <IconEye />
                        {a.status !== 'closed' && <IconUpload />}
                        {a.status !== 'closed' && <IconEdit />}
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
