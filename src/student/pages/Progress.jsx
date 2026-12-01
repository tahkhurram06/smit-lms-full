import PageHeader from '../components/PageHeader'
import RingStat from '../components/RingStat'
import { progressModules } from '../mockData'

const statusColor = { done: 'var(--green)', active: 'var(--gold)', behind: 'var(--coral)' }

export default function Progress() {
  const total = progressModules.reduce((s, m) => s + m.total, 0)
  const completed = progressModules.reduce((s, m) => s + m.completed, 0)

  return (
    <>
      <PageHeader section="Progress" title="Your learning progress" />

      <div className="ledger-row">
        <div className="ledger-card">
          <div>
            <div className="ledger-label">Total topics</div>
            <div className="ledger-value">{total}</div>
          </div>
        </div>
        <div className="ledger-card">
          <div>
            <div className="ledger-label">Completed</div>
            <div className="ledger-value" style={{ color: 'var(--green)' }}>{completed}</div>
          </div>
        </div>
        <div className="ledger-card">
          <div>
            <div className="ledger-label">Pending</div>
            <div className="ledger-value" style={{ color: 'var(--coral)' }}>{total - completed}</div>
          </div>
        </div>
      </div>

      <div className="panel">
        {progressModules.map((m) => {
          const pct = Math.round((m.completed / m.total) * 100)
          return (
            <div key={m.name} className="module-row">
              <div className="module-status-bar" style={{ background: statusColor[m.status] }} />
              <div className="module-row-body">
                <div className="module-name">{m.name}</div>
                <div className="module-sub">Topics: {m.completed}/{m.total}</div>
              </div>
              <RingStat pct={pct} color={statusColor[m.status]} />
            </div>
          )
        })}
      </div>
    </>
  )
}
