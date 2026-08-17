export default function Header({ round, phase, enemiesLeft }) {
  return (
    <div className="hud-header">
      <div className="title-block">
        <div className="eyebrow">SQUAD TACTICS // LIVE OPERATION</div>
        <h1>
          VANGUARD <span>PROTOCOL</span>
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
      </div>
    </div>
  );
}
