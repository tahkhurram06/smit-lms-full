import { useState, useMemo } from 'react'
import PageHeader from '../components/PageHeader'
import { IconCheck, IconX } from '../components/Icons'
import { students } from '../data/mockData'
import { useBatch } from '../data/BatchContext'

export default function Attendance() {
  const { batch } = useBatch()
  const batchStudents = useMemo(() => students.filter((s) => s.batch === batch.id), [batch.id])

  const [marks, setMarks] = useState(() =>
    Object.fromEntries(batchStudents.map((s) => [s.id, 'present'])),
  )
  const [saved, setSaved] = useState(false)

  const setMark = (id, val) => {
    setMarks((m) => ({ ...m, [id]: val }))
    setSaved(false)
  }

  const presentCount = Object.values(marks).filter((v) => v === 'present').length
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' })

  return (
    <>
      <PageHeader section="Attendance" title={`Mark attendance · ${batch.name}`} />

      <div className="ledger-row">
        <div className="ledger-card"><div><div className="ledger-label">Date</div><div className="ledger-value" style={{ fontSize: 17 }}>{today}</div></div></div>
        <div className="ledger-card"><div><div className="ledger-label">Present</div><div className="ledger-value" style={{ color: 'var(--green)' }}>{presentCount}</div></div></div>
        <div className="ledger-card"><div><div className="ledger-label">Absent</div><div className="ledger-value" style={{ color: 'var(--coral)' }}>{batchStudents.length - presentCount}</div></div></div>
      </div>

      <div className="panel">
        <div className="panel-head">
          <div className="panel-title">{batchStudents.length} students</div>
          <button className="btn btn-primary" onClick={() => setSaved(true)}>Save attendance</button>
        </div>

        {saved && <div className="empty-note" style={{ color: 'var(--green)', marginBottom: 10 }}>Attendance saved for {today}.</div>}

        {batchStudents.map((s) => (
          <div key={s.id} className="roster-row">
            <div className="roster-avatar">{s.name.split(' ').map((w) => w[0]).join('').slice(0, 2)}</div>
            <div style={{ flex: 1 }}>
              <div className="roster-name">{s.name}</div>
              <div className="roster-sub">Roll #{s.id} · Overall {s.attendance}%</div>
            </div>
            <div className="attendance-toggle-group">
              <button
                className={`icon-toggle present${marks[s.id] === 'present' ? ' selected' : ''}`}
                onClick={() => setMark(s.id, 'present')}
                title="Mark present"
              >
                <IconCheck />
              </button>
              <button
                className={`icon-toggle absent${marks[s.id] === 'absent' ? ' selected' : ''}`}
                onClick={() => setMark(s.id, 'absent')}
                title="Mark absent"
              >
                <IconX />
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
