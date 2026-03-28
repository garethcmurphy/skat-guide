import { useState } from 'react';
import { deductions, categories } from './data/deductions';
import DeductionCard from './components/DeductionCard';
import DeductionDetail from './components/DeductionDetail';
import './App.css';

export default function App() {
  const [selected, setSelected] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = deductions.filter((d) => {
    const matchCat = activeCategory === 'All' || d.category === activeCategory;
    const matchSearch =
      search === '' ||
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.nameEn.toLowerCase().includes(search.toLowerCase()) ||
      d.summary.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  if (selected) {
    return <DeductionDetail deduction={selected} onBack={() => setSelected(null)} />;
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div className="header-logo">🇩🇰</div>
          <div>
            <h1 className="header-title">Danish SKAT Deductions Guide</h1>
            <p className="header-subtitle">
              Everything you can claim on your årsopgørelse — step by step
            </p>
          </div>
        </div>
        <a
          href="https://www.skat.dk/borger/aarsopgoerelsen"
          target="_blank"
          rel="noopener noreferrer"
          className="header-cta"
        >
          Open årsopgørelse →
        </a>
      </header>

      <main className="app-main">
        <div className="controls">
          <input
            type="text"
            className="search-input"
            placeholder="Search deductions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="category-filters">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">No deductions found. Try a different search.</div>
        ) : (
          <div className="deductions-grid">
            {filtered.map((d) => (
              <DeductionCard key={d.id} deduction={d} onClick={setSelected} />
            ))}
          </div>
        )}

        <div className="app-footer">
          <p>
            ℹ️ Rates shown are for tax year 2024. Always verify current figures on{' '}
            <a href="https://www.skat.dk" target="_blank" rel="noopener noreferrer">
              skat.dk
            </a>
            . This guide is for informational purposes only.
          </p>
        </div>
      </main>
    </div>
  );
}
