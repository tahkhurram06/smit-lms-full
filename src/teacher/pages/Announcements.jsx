import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import { announcements as initialAnnouncements } from '../data/mockData'
import { useBatch } from '../data/BatchContext'

export default function Announcements() {
  const { batch } = useBatch()
  const [list, setList] = useState(initialAnnouncements)
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')

  const post = () => {
    if (!title.trim() || !body.trim()) return
    setList((l) => [
      { id: Date.now(), title, body, batch: batch.name, date: 'Just now' },
      ...l,
    ])
    setTitle('')
    setBody('')
  }

  return (
    <>
      <PageHeader section="Announcements" title="Announcements" />

      <div className="panel compose-box">
        <div className="panel-title" style={{ marginBottom: 12 }}>Post to {batch.name}</div>
        <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <textarea placeholder="Write your announcement…" value={body} onChange={(e) => setBody(e.target.value)} />
        <button className="btn btn-primary" onClick={post}>Post announcement</button>
      </div>

      {list.map((a) => (
        <div key={a.id} className="announcement-card">
          <div className="announcement-head">
            <div className="announcement-title">{a.title}</div>
            <div className="announcement-date">{a.date}</div>
          </div>
          <div className="announcement-body">{a.body}</div>
          <span className="pill pill-gold">{a.batch}</span>
        </div>
      ))}
    </>
  )
}
