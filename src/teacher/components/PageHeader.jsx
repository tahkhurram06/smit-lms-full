import BatchSwitcher from './BatchSwitcher'

export default function PageHeader({ title, section, showBatch = true }) {
  return (
    <div className="topbar">
      <div>
        <div className="crumb">
          Home {section && <>› <b>{section}</b></>}
        </div>
        <h1 className="page-title">{title}</h1>
      </div>
      {showBatch && <BatchSwitcher />}
    </div>
  )
}
