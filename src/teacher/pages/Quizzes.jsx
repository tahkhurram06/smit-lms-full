import PageHeader from '../components/PageHeader'
import { IconPlus } from '../components/Icons'
import { quizzesOverview } from '../data/mockData'
import { useBatch } from '../data/BatchContext'

export default function Quizzes() {
  const { batch } = useBatch()
  const list = quizzesOverview.filter((q) => q.batch === batch.name)

  return (
    <>
      <PageHeader section="Quizzes" title={`Quizzes · ${batch.name}`} />

      <div className="panel">
        <div className="panel-head">
          <div className="panel-title">{list.length} quizzes</div>
          <button className="btn btn-primary"><IconPlus />New quiz</button>
        </div>

        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr><th>Title</th><th>Module</th><th>Attempted</th><th>Avg. score</th><th>Status</th></tr>
            </thead>
            <tbody>
              {list.map((q) => (
                <tr key={q.id}>
                  <td className="strong">{q.title}</td>
                  <td>{q.module}</td>
                  <td>{q.attempted}/{q.total}</td>
                  <td>
                    {q.avgScore === null ? '—' : (
                      <div className="score-cell">
                        <div className="score-track">
                          <div className="score-fill" style={{ width: `${q.avgScore}%`, background: q.avgScore >= 75 ? 'var(--green)' : 'var(--coral)' }} />
                        </div>
                        <span>{q.avgScore}%</span>
                      </div>
                    )}
                  </td>
                  <td><span className={`pill ${q.status === 'published' ? 'pill-green' : 'pill-gold'}`}>{q.status.toUpperCase()}</span></td>
                </tr>
              ))}
              {list.length === 0 && <tr><td colSpan={5} className="empty-note">No quizzes for this batch yet.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
