export default function Header({ round, phase, enemiesLeft, mission, onAbort }) {
  return (
    <div className="hud-header">
      <div className="title-block">
        <div className="eyebrow">{mission ? mission.code + " // " + mission.name : "LIVE OPERATION"}</div>
        <h1>
          VANGUARD <span>COMMAND</span>
        </h1>
      </div>
      <div className="status-strip">
        <div className="status-chip">
          <b>{round}</b>
          <small>ROUND</small>
        </div>
        <div className="status-chip phase">
          <b>{phase === "player" ? "SQUAD" : "HOSTILE"}</b>
          <small>PHASE</small>
        </div>
        <div className="status-chip">
          <b>{enemiesLeft}</b>
          <small>HOSTILES</small>
        </div>
        {onAbort && (
          <button className="btn abort" onClick={onAbort}>
            ABORT
          </button>
        )}
      </div>
    </div>
  );
}
