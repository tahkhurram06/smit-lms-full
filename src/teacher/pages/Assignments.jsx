import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import { IconPlus } from '../components/Icons'
import { assignmentsToGrade, submissionsForAssignment } from '../data/mockData'
import { useBatch } from '../data/BatchContext'

export default function Assignments() {
  const { batch } = useBatch()
  const [openId, setOpenId] = useState(null)
  const [scores, setScores] = useState({})

  const list = assignmentsToGrade.filter((a) => a.batch === batch.name)
  const open = assignmentsToGrade.find((a) => a.id === openId)

  const setScore = (studentId, val) => setScores((s) => ({ ...s, [studentId]: val }))

  if (open) {
    return (
      <>
        <PageHeader section="Assignments" title={open.title} />
        <button className="btn btn-ghost" style={{ marginBottom: 16 }} onClick={() => setOpenId(null)}>← Back to assignments</button>

        <div className="ledger-row">
          <div className="ledger-card"><div><div className="ledger-label">Submitted</div><div className="ledger-value">{open.submitted}<small>/{open.total}</small></div></div></div>
          <div className="ledger-card"><div><div className="ledger-label">Ungraded</div><div className="ledger-value" style={{ color: open.ungraded ? 'var(--coral)' : 'var(--text-bright)' }}>{open.ungraded}</div></div></div>
          <div className="ledger-card"><div><div className="ledger-label">Due date</div><div className="ledger-value" style={{ fontSize: 17 }}>{open.due}</div></div></div>
        </div>

        <div className="panel">
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr><th>Student</th><th>Submitted</th><th>Status</th><th>Score</th></tr>
              </thead>
              <tbody>
                {submissionsForAssignment.map((sub) => (
                  <tr key={sub.studentId}>
                    <td className="strong">{sub.name}</td>
                    <td>{sub.submittedAt}</td>
                    <td>
                      <span className={`pill ${sub.status === 'graded' ? 'pill-green' : sub.status === 'missing' ? 'pill-coral' : 'pill-gold'}`}>
                        {sub.status.toUpperCase()}
                      </span>
                    </td>
                    <td>
                      {sub.status === 'missing' ? '—' : (
                        <input
                          className="grade-input"
                          type="number"
                          min="0"
                          max="100"
                          placeholder={sub.score ?? '—'}
                          value={scores[sub.studentId] ?? (sub.score ?? '')}
                          onChange={(e) => setScore(sub.studentId, e.target.value)}
                        />
                      )}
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

  return (
    <>
      <PageHeader section="Assignments" title={`Assignments · ${batch.name}`} />

      <div className="panel">
        <div className="panel-head">
          <div className="panel-title">{list.length} assignments</div>
          <button className="btn btn-primary"><IconPlus />New assignment</button>
        </div>

        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr><th>Assignment</th><th>Due date</th><th>Submitted</th><th>Ungraded</th><th></th></tr>
            </thead>
            <tbody>
              {list.map((a) => (
                <tr key={a.id}>
                  <td className="strong">{a.title}</td>
                  <td>{a.due}</td>
                  <td>{a.submitted}/{a.total}</td>
                  <td>{a.ungraded > 0 ? <span className="pill pill-coral">{a.ungraded} to grade</span> : <span className="pill pill-green">All graded</span>}</td>
                  <td><button className="btn btn-ghost" onClick={() => setOpenId(a.id)}>Review</button></td>
                </tr>
              ))}
              {list.length === 0 && <tr><td colSpan={5} className="empty-note">No assignments for this batch yet.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
