import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import { IconSearch } from '../components/Icons'
import { students } from '../data/mockData'
import { useBatch } from '../data/BatchContext'

export default function Students() {
  const { batch } = useBatch()
  const [query, setQuery] = useState('')

  const list = students
    .filter((s) => s.batch === batch.id)
    .filter((s) => s.name.toLowerCase().includes(query.toLowerCase()) || String(s.id).includes(query))

  return (
    <>
      <PageHeader section="Students" title={`Students · ${batch.name}`} />

      <div className="ledger-row">
        <div className="ledger-card"><div><div className="ledger-label">Enrolled</div><div className="ledger-value">{students.filter((s) => s.batch === batch.id).length}</div></div></div>
        <div className="ledger-card"><div><div className="ledger-label">Avg. score</div><div className="ledger-value">{Math.round(list.reduce((s, st) => s + st.avgScore, 0) / (list.length || 1))}%</div></div></div>
        <div className="ledger-card"><div><div className="ledger-label">Below 75% attendance</div><div className="ledger-value" style={{ color: 'var(--coral)' }}>{students.filter((s) => s.batch === batch.id && s.attendance < 75).length}</div></div></div>
      </div>

      <div className="panel">
        <div className="panel-head">
          <div className="search-box">
            <IconSearch />
            <input placeholder="Search by name or roll number" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
        </div>

        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr><th>Student</th><th>Roll no.</th><th>Attendance</th><th>Avg. score</th><th>Pending work</th></tr>
            </thead>
            <tbody>
              {list.map((s) => (
                <tr key={s.id}>
                  <td className="strong">{s.name}</td>
                  <td>{s.id}</td>
                  <td>
                    <span className={`pill ${s.attendance < 75 ? 'pill-coral' : 'pill-green'}`}>{s.attendance}%</span>
                  </td>
                  <td>{s.avgScore}%</td>
                  <td>{s.pendingWork > 0 ? <span className="pill pill-gold">{s.pendingWork} pending</span> : '—'}</td>
                </tr>
              ))}
              {list.length === 0 && (
                <tr><td colSpan={5} className="empty-note">No students match "{query}"</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
