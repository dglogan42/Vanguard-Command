import { COLS, ROWS, key } from "../game/constants";
import { isObstacle, unitAt } from "../game/engine";

export default function Grid({ units, reachable, targetableEnemies, armedCard, selectedId, onCellClick, onUnitClick, floats }) {
  const reachSet = new Set(reachable.map((t) => key(t.x, t.y)));
  const cells = [];

  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      const u = unitAt(units, x, y);
      const k = key(x, y);
      const classes = ["cell"];
      if (isObstacle(x, y)) classes.push("obstacle");
      if (reachSet.has(k)) classes.push("reachable");

      let targetable = false;
      if (u) {
        if (u.id === selectedId) classes.push("selected");
        if (targetableEnemies.includes(u.id)) targetable = true;
        if (armedCard) {
          const wantsThis = (armedCard.target === "enemy" && u.team === "enemy") || (armedCard.target === "ally" && u.team === "player");
          if (wantsThis) targetable = true;
        }
        if (targetable) classes.push("targetable");
      }

      cells.push(
        <div
          key={k}
          className={classes.join(" ")}
          onClick={() => {
            if (u) onUnitClick(u);
            else if (reachSet.has(k)) onCellClick(x, y);
          }}
        >
          {u && <UnitToken unit={u} float={floats[u.id]} />}
        </div>
      );
    }
  }

  return <div id="grid">{cells}</div>;
}

function UnitToken({ unit, float }) {
  const pct = Math.max(0, (100 * unit.hp) / unit.maxHp);
  return (
    <div className={"unit-token " + unit.team + (unit.acted && unit.team === "player" ? " acted" : "")}>
      <span>{unit.sym}</span>
      <div className="hp-bar">
        <div className="hp-fill" style={{ width: pct + "%" }} />
      </div>
      {unit.shield && <div className="shield-dot">S</div>}
      {float && <div className={"dmg-float" + (float.isHeal ? " heal" : "")}>{float.text}</div>}
    </div>
  );
}
