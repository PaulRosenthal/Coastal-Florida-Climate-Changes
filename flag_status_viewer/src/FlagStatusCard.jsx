import React, { useState, useEffect, useCallback } from 'react';

const FLAG_META = {
  double: {
    image: 'https://seaflchange.org/img/flag_status_images/double_red_flags.png',
    label: 'Double Red — Closed',
    tone: 'double',
    alt: 'Double red beach warning flags',
  },
  red: {
    image: 'https://seaflchange.org/img/flag_status_images/red_flag.png',
    label: 'Red — High Hazard',
    tone: 'red',
    alt: 'Red beach warning flag',
  },
  yellow: {
    image: 'https://seaflchange.org/img/flag_status_images/yellow_flag.png',
    label: 'Yellow — Medium Hazard',
    tone: 'yellow',
    alt: 'Yellow beach warning flag',
  },
  green: {
    image: 'https://seaflchange.org/img/flag_status_images/green_flag.png',
    label: 'Green — Low Hazard',
    tone: 'green',
    alt: 'Green beach warning flag',
  },
  purple: {
    image: 'https://seaflchange.org/img/flag_status_images/purple_flag.png',
    label: 'Purple — Marine Life',
    tone: 'purple',
    alt: 'Purple beach warning flag',
  },
};

function parseFlagMeta(text) {
  if (!text || typeof text !== 'string') return null;
  const match = text.toLowerCase().match(/\b(double|red|yellow|purple|green)\b/);
  return match ? FLAG_META[match[1]] || null : null;
}

function FlagStatusCard({ title, region, statusUrl, refreshKey = 0 }) {
  const [statusText, setStatusText] = useState('');
  const [flagMeta, setFlagMeta] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadStatus = useCallback(
    async (signal) => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch(statusUrl, { signal, cache: 'no-store' });
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const text = (await response.text()).trim();
        setStatusText(text);
        setFlagMeta(parseFlagMeta(text));
      } catch (err) {
        if (err.name === 'AbortError') return;
        console.error(`Failed to load flag status for ${title}:`, err);
        setError('Unable to load the latest flag status right now.');
        setFlagMeta(null);
        setStatusText('');
      } finally {
        if (!signal.aborted) {
          setIsLoading(false);
        }
      }
    },
    [statusUrl, title]
  );

  useEffect(() => {
    const controller = new AbortController();
    loadStatus(controller.signal);
    return () => controller.abort();
  }, [loadStatus, refreshKey]);

  const cardTone = error ? 'error' : flagMeta?.tone || 'default';

  return (
    <article className={`flag-card flag-card--${cardTone}`} aria-live="polite">
      <div className="flag-card__header">
        <h2 className="flag-card__title">{title}</h2>
        {region && <span className="flag-card__region">{region}</span>}
        {!isLoading && flagMeta && (
          <span className={`status-badge status-badge--${flagMeta.tone}`}>
            {flagMeta.label}
          </span>
        )}
        {!isLoading && error && (
          <span className="status-badge">Unavailable</span>
        )}
      </div>

      <div className="flag-card__media">
        {isLoading ? (
          <div className="loading-wrap" role="status">
            <span className="spinner" aria-hidden="true" />
            <span>Fetching latest status…</span>
          </div>
        ) : flagMeta ? (
          <img
            className="flag-card__image"
            src={flagMeta.image}
            alt={flagMeta.alt}
          />
        ) : (
          <img
            className="flag-card__image"
            src="https://seaflchange.org/img/loading.gif"
            alt="Beach flag status placeholder"
            style={{ opacity: error ? 0.35 : 0.7 }}
          />
        )}
      </div>

      {!isLoading && !error && statusText && (
        <p className="flag-card__status-text">{statusText}</p>
      )}
      {!isLoading && error && (
        <p className="flag-card__error">{error}</p>
      )}
    </article>
  );
}

export default FlagStatusCard;
