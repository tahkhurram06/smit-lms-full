import PageHeader from '../components/PageHeader'
import { feeOverview, feeDefaulters } from '../data/mockData'
import { useBatch } from '../data/BatchContext'

export default function Fees() {
  const { batch } = useBatch()
  const overview = feeOverview.find((f) => f.batch === batch.name)
  const defaulters = feeDefaulters.filter((d) => d.batch === batch.name)

  return (
    <>
      <PageHeader section="Fees" title={`Fee overview · ${batch.name}`} showBatch />

      {overview && (
        <div className="ledger-row">
          <div className="ledger-card"><div><div className="ledger-label">Paid</div><div className="ledger-value" style={{ color: 'var(--green)' }}>{overview.paid}<small>/{overview.totalStudents}</small></div></div></div>
          <div className="ledger-card"><div><div className="ledger-label">Pending</div><div className="ledger-value" style={{ color: 'var(--gold)' }}>{overview.pending}</div></div></div>
          <div className="ledger-card"><div><div className="ledger-label">Overdue</div><div className="ledger-value" style={{ color: 'var(--coral)' }}>{overview.overdue}</div></div></div>
        </div>
      )}

      <div className="panel">
        <div className="panel-title" style={{ marginBottom: 10 }}>Students with outstanding fee — {overview?.month}</div>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr><th>Student</th><th>Roll no.</th><th>Amount</th><th>Status</th></tr>
            </thead>
            <tbody>
              {defaulters.map((d) => (
                <tr key={d.id} className={`row-accent ${d.status === 'overdue' ? 'absent' : 'leave'}`}>
                  <td className="strong">{d.name}</td>
                  <td>{d.id}</td>
                  <td>Rs. {d.amount.toLocaleString()}/-</td>
                  <td><span className={`pill ${d.status === 'overdue' ? 'pill-coral' : 'pill-gold'}`}>{d.status.toUpperCase()}</span></td>
                </tr>
              ))}
              {defaulters.length === 0 && <tr><td colSpan={4} className="empty-note">Everyone in this batch has paid.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      <div className="panel">
        <div className="panel-title" style={{ marginBottom: 10 }}>All batches at a glance</div>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr><th>Batch</th><th>Students</th><th>Paid</th><th>Pending</th><th>Overdue</th></tr>
            </thead>
            <tbody>
              {feeOverview.map((f) => (
                <tr key={f.batch}>
                  <td className="strong">{f.batch}</td>
                  <td>{f.totalStudents}</td>
                  <td style={{ color: 'var(--green)' }}>{f.paid}</td>
                  <td style={{ color: 'var(--gold)' }}>{f.pending}</td>
                  <td style={{ color: 'var(--coral)' }}>{f.overdue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
