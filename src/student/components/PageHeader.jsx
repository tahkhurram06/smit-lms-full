import { student } from '../mockData'

export default function PageHeader({ section, title }) {
  return (
    <div className="topbar">
      <div>
        <div className="crumb">
          Home {section && <>› <b>{student.course}</b> › <b>{section}</b></>}
        </div>
        <h1 className="page-title">{title}</h1>
      </div>
    </div>
  )
}
