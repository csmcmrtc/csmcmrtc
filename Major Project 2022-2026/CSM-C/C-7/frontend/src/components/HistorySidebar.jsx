export default function HistorySidebar({ history, onSelect, onClear }) {
  const formatTime = (iso) => {
    const d = new Date(iso)
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) +
      ' · ' +
      d.toLocaleDateString([], { month: 'short', day: 'numeric' })
  }

  return (
    <aside className="sidebar" aria-label="Description history">
      <div className="sidebar-header">
        <h2>
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ opacity: 0.6 }}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
          </svg>
          History
          {history.length > 0 && (
            <span className="count">{history.length}</span>
          )}
        </h2>
        {history.length > 0 && (
          <button
            className="sidebar-clear"
            onClick={onClear}
            aria-label="Clear all history"
          >
            Clear all
          </button>
        )}
      </div>

      <div className="history-list" role="list">
        {history.length === 0 ? (
          <div className="history-empty">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0 0 22.5 18.75V5.25A2.25 2.25 0 0 0 20.25 3H3.75A2.25 2.25 0 0 0 1.5 5.25v13.5A2.25 2.25 0 0 0 3.75 21Z" />
            </svg>
            <p>No descriptions yet.<br />Capture or upload an image to get started.</p>
          </div>
        ) : (
          history.map((entry) => (
            <div
              key={entry.id}
              className="history-item"
              role="listitem"
              tabIndex={0}
              onClick={() => onSelect(entry)}
              onKeyDown={(e) => { if (e.key === 'Enter') onSelect(entry) }}
              aria-label={`View description: ${entry.caption}`}
            >
              <div className="history-time">{formatTime(entry.timestamp)}</div>
              <div className="history-caption">{entry.description}</div>
            </div>
          ))
        )}
      </div>
    </aside>
  )
}
