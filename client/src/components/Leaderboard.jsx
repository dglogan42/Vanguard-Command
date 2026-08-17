export default function Leaderboard({ entries, loading }) {
  return (
    <div className="panel-box">
      <div className="label">COMMAND LEADERBOARD // FASTEST CLEARS</div>
      {loading ? (
        <div className="empty" style={{ color: "var(--text-dim)", fontSize: 11 }}>
          Loading...
        </div>
      ) : entries.length === 0 ? (
        <div className="empty" style={{ color: "var(--text-dim)", fontSize: 11 }}>
          No runs logged yet. Be the first to clear the sector.
        </div>
      ) : (
        <div>
          {entries.map((e, i) => (
            <div key={i} className="stat-row" style={{ borderTop: i === 0 ? "none" : undefined }}>
              <span>
                {i + 1}. {e.name}
              </span>
              <b>{e.round} rds{e.mission ? ` · ${e.mission}` : ""}</b>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
