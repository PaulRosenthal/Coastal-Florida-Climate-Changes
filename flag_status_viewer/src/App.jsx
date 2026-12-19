import { useState } from 'react';
import './App.css';
import CurrentPanamaCityBeachFlagStatus from './panama_city_beach_flag_status';
import CurrentSouthWaltonFlagStatus from './south_walton_flag_status';

const FLAG_GUIDE = [
  { key: 'green', label: 'Green', desc: 'Low hazard, calm conditions' },
  { key: 'yellow', label: 'Yellow', desc: 'Medium hazard, moderate surf' },
  { key: 'red', label: 'Red', desc: 'High hazard, strong currents' },
  { key: 'double', label: 'Double Red', desc: 'Water closed to public' },
  { key: 'purple', label: 'Purple', desc: 'Dangerous marine life' },
];

function App() {
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <div className="app-shell">
      <div className="app-container">
        <header className="app-header">
          <p className="eyebrow">Live Surf Safety</p>
          <h1 className="app-title">Emerald Coast Beach Flags Status Viewer</h1>
          <p className="app-subtitle">
            Check the latest beach warning flag conditions for Panama City Beach
            and South Walton County (30A).
          </p>
          <div className="header-actions">
            <button
              type="button"
              className="refresh-button"
              onClick={() => setRefreshKey((k) => k + 1)}
            >
              <span aria-hidden="true">↻</span> Refresh Status
            </button>
          </div>
        </header>

        <main>
          <section className="cards-grid" aria-label="Current beach flag statuses">
            <CurrentPanamaCityBeachFlagStatus refreshKey={refreshKey} />
            <CurrentSouthWaltonFlagStatus refreshKey={refreshKey} />
          </section>
        </main>

        <section className="legend-section" aria-label="Beach warning flag color guide">
          <h2 className="legend-title">Flag Color Guide</h2>
          <div className="legend-grid">
            {FLAG_GUIDE.map((item) => (
              <div className="legend-item" key={item.key}>
                <span
                  className={`legend-dot legend-dot--${item.key}`}
                  aria-hidden="true"
                />
                <div>
                  <div className="legend-label">{item.label}</div>
                  <div className="legend-desc">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <aside className="promo-card" aria-label="Support this project">
          <div className="promo-card__content">
            <h2 className="promo-card__title">Support this project!</h2>
            <p className="promo-card__text">
              If you find this website helpful, please consider downloading my
              iPhone app, <strong>NW Florida Beach Flags</strong>, available on
              the App Store. In addition to Panama City Beach (PCB) and South
              Walton (30A), the app also includes{' '}
              <strong>Destin beach flags</strong> and allows you to add the flag
              status for any of these locations to your Home Screen.
            </p>
          </div>
          <a
            className="app-store-link"
            href="https://apps.apple.com/us/app/emerald-coast-beach-flags/id6782753571"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              className="app-store-badge"
              src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
              alt="Download on the App Store"
            />
          </a>
        </aside>

        <footer className="app-footer">
          <a
            className="app-link"
            href="https://seaflchange.org"
            target="_blank"
            rel="noopener noreferrer"
          >
            Sea Florida Change
          </a>
        </footer>
      </div>
    </div>
  );
}

export default App;
