import PageHeader from '../components/PageHeader'
import { IconCopy, IconPhone } from '../components/Icons'
import { feeHistory } from '../mockData'

export default function Payment() {
  return (
    <>
      <PageHeader section="Payment" title="Fee & payments" />

      <div className="two-col" style={{ marginBottom: 18 }}>
        <div className="panel" style={{ marginBottom: 0 }}>
          <div className="panel-title" style={{ marginBottom: 14 }}>Pay your fee via JazzCash</div>
          <ol className="steps-list">
            <li>Open the <b>JazzCash</b> app</li>
            <li>Tap <b>More</b></li>
            <li>Go to the <b>Education</b> tab</li>
            <li>Tap <b>Universities</b></li>
            <li>Select <b>Saylani Education</b> from the list</li>
            <li>Paste your <b>Voucher ID</b></li>
            <li>Confirm and pay your fee</li>
          </ol>
        </div>

        <div className="phone-mock">
          <div className="ring-icon"><IconPhone style={{ width: 24, height: 24 }} /></div>
          <div className="module-name" style={{ marginBottom: 4 }}>JazzCash</div>
          <div className="cap">Scan or open the app to pay</div>
        </div>
      </div>

      <div className="panel">
        <div className="panel-title" style={{ marginBottom: 10 }}>Fee history</div>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr><th>Month</th><th>Amount</th><th>Type</th><th>Due date</th><th>Voucher ID</th><th>Status</th></tr>
            </thead>
            <tbody>
              {feeHistory.map((f) => (
                <tr key={f.voucher}>
                  <td className="strong">{f.month}</td>
                  <td>Rs. {f.amount.toLocaleString()}/-</td>
                  <td>{f.type}</td>
                  <td>{f.due}</td>
                  <td>
                    <span className="copy-chip">
                      {f.voucher}
                      <IconCopy style={{ width: 12, height: 12 }} />
                    </span>
                  </td>
                  <td><span className="pill pill-green">PAID</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
