export default function MissionSelect({ missions, unlocked, best, onDeploy }) {
  return (
    <div className="briefing">
      <div className="hud-header">
        <div className="title-block">
          <div className="eyebrow">VANGUARD COMMAND // OFFLINE</div>
          <h1>
            VANGUARD <span>COMMAND</span>
          </h1>
        </div>
      </div>
      <p className="brief-lead">Four operations. Clear one to unlock the next. Progress saves on this device.</p>
      <div className="mission-list">
        {missions.map((m, i) => {
          const open = i < unlocked;
          const record = best[m.id];
          return (
            <button key={m.id} className={"mission-card" + (open ? "" : " locked")} disabled={!open} onClick={() => onDeploy(m)}>
              <div className="mission-code">{m.code}</div>
              <div className="mission-name">{m.name}</div>
              <div className="mission-sub">{open ? m.subtitle : "CLASSIFIED"}</div>
              <p>{open ? m.briefing : "Clear the previous sector."}</p>
              <div className="mission-foot">
                {record ? <span>BEST {record} RDS</span> : <span>{open ? "NO CLEAR" : "LOCKED"}</span>}
                <span>{open ? "DEPLOY →" : "—"}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
