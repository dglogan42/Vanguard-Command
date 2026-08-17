export default function UnitInfo({ unit, onWait }) {
  return (
    <div className="panel-box" id="unit-info">
      <div className="label">UNIT STATUS</div>
      {!unit ? (
        <div className="empty">No unit selected. Click a cyan unit on the grid.</div>
      ) : (
        <>
          <div className="name">{unit.name}</div>
          <div className="role">{unit.role}</div>
          <div className="stat-row">
            <span>HP</span>
            <b>
              {unit.hp} / {unit.maxHp}
            </b>
          </div>
          <div className="stat-row">
            <span>ATK</span>
            <b>
              {unit.atk}
              {unit.atkBuff ? ` +${unit.atkBuff}` : ""}
            </b>
          </div>
          <div className="stat-row">
            <span>MOVE</span>
            <b>{unit.move}</b>
          </div>
          <div className="stat-row">
            <span>RANGE</span>
            <b>{unit.range}</b>
          </div>
          <div className="actions-row">
            <button className="btn" onClick={onWait}>
              HOLD
            </button>
          </div>
        </>
      )}
    </div>
  );
}
