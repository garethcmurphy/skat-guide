import './DeductionDetail.css';

export default function DeductionDetail({ deduction, onBack }) {
  return (
    <div className="detail-page">
      <button className="back-btn" onClick={onBack}>
        ← Back to all deductions
      </button>

      <div className="detail-header" style={{ '--detail-color': deduction.color }}>
        <span className="detail-icon">{deduction.icon}</span>
        <div>
          <span className="detail-badge" style={{ background: deduction.color }}>{deduction.category}</span>
          <h1 className="detail-title">{deduction.name}</h1>
          <p className="detail-name-en">{deduction.nameEn}</p>
          <p className="detail-summary">{deduction.summary}</p>
        </div>
      </div>

      <div className="detail-sections">
        <section className="detail-section">
          <h2>✅ Who Can Claim</h2>
          <ul>
            {deduction.whoCanClaim.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="detail-section">
          <h2>📋 How to Claim (Step by Step)</h2>
          <ol>
            {deduction.howToClaim.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </section>

        <section className="detail-section">
          <h2>💰 Rates & Limits</h2>
          <table className="rates-table">
            <tbody>
              {deduction.rates.map((rate, i) => (
                <tr key={i}>
                  <td>{rate.label}</td>
                  <td className="rate-value">{rate.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="detail-section">
          <h2>📎 Evidence / Documentation</h2>
          <ul>
            {deduction.evidence.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="detail-section tips-section">
          <h2>💡 Tips & Watch-outs</h2>
          <ul>
            {deduction.tips.map((tip, i) => (
              <li key={i}>{tip}</li>
            ))}
          </ul>
        </section>

        <div className="detail-footer">
          <a
            href="https://www.skat.dk/borger/aarsopgoerelsen"
            target="_blank"
            rel="noopener noreferrer"
            className="skat-link"
          >
            📖 Open your årsopgørelse on skat.dk →
          </a>
          {deduction.link && deduction.link !== 'https://www.skat.dk' && (
            <a
              href={deduction.link}
              target="_blank"
              rel="noopener noreferrer"
              className="skat-link secondary"
            >
              🔗 SKAT guidance for this deduction →
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
