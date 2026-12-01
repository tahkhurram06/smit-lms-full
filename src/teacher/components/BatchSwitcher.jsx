import { useState, useRef, useEffect } from 'react'
import { batches } from '../data/mockData'
import { useBatch } from '../data/BatchContext'
import { IconChevronDown } from './Icons'

export default function BatchSwitcher() {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const { batch, setBatchId } = useBatch()

  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  return (
    <div className="batch-switcher" ref={ref}>
      <button className="batch-switcher-btn" onClick={() => setOpen((o) => !o)}>
        {batch.name}
        <IconChevronDown />
      </button>
      {open && (
        <div className="batch-dropdown">
          {batches.map((b) => (
            <div
              key={b.id}
              className={`batch-dropdown-item${b.id === batch.id ? ' active' : ''}`}
              onClick={() => { setBatchId(b.id); setOpen(false) }}
            >
              <div className="batch-dropdown-name">{b.name}</div>
              <div className="batch-dropdown-sub">{b.course} · {b.students} students</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
