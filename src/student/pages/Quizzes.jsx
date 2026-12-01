import PageHeader from '../components/PageHeader'
import { quizzes } from '../mockData'

export default function Quizzes() {
  return (
    <>
      <PageHeader section="Quiz" title="Quizzes" />

      <div className="panel" style={{ background: 'var(--panel-raised)', borderColor: 'var(--line)' }}>
        <div className="panel-title" style={{ marginBottom: 8 }}>Before you start</div>
        <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, color: 'var(--text-dim)', lineHeight: 1.9 }}>
          <li>Quizzes must be completed in a single session once started.</li>
          <li>Switching tabs or leaving the window will be recorded.</li>
          <li>Make sure your internet connection is stable.</li>
          <li>The quiz opens in fullscreen mode.</li>
        </ul>
      </div>

      <div className="panel">
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr><th>Title</th><th>Module</th><th>Questions</th><th>Attempts</th><th>Score</th><th>Status</th></tr>
            </thead>
            <tbody>
              {quizzes.map((q) => (
                <tr key={q.id}>
                  <td className="strong">{q.title}</td>
                  <td>{q.module}</td>
                  <td>{q.questions}</td>
                  <td>{q.attempts}</td>
                  <td>
                    <div className="score-cell">
                      <div className="score-track">
                        <div
                          className="score-fill"
                          style={{ width: `${q.score}%`, background: q.status === 'passed' ? 'var(--green)' : 'var(--coral)' }}
                        />
                      </div>
                      <span>{q.score}%</span>
                    </div>
                  </td>
                  <td>
                    <span className={`pill ${q.status === 'passed' ? 'pill-green' : 'pill-coral'}`}>
                      {q.status.toUpperCase()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="empty-note">Contact your instructor if you have any issues accessing your quizzes.</div>
    </>
  )
}
