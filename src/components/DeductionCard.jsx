import { useState } from 'react';
import './DeductionCard.css';

export default function DeductionCard({ deduction, onClick }) {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      className={`deduction-card ${hovered ? 'hovered' : ''}`}
      style={{ '--card-color': deduction.color }}
      onClick={() => onClick(deduction)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="card-icon">{deduction.icon}</div>
      <div className="card-content">
        <div className="card-badge" style={{ background: deduction.color }}>{deduction.category}</div>
        <h3 className="card-title">{deduction.name}</h3>
        <p className="card-name-en">{deduction.nameEn}</p>
        <p className="card-summary">{deduction.summary}</p>
      </div>
      <div className="card-arrow">→</div>
    </button>
  );
}
