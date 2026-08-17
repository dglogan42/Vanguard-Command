import { MAX_ENERGY } from "../game/constants";

export default function CardHand({ hand, energy, phase, armedIdx, onArm }) {
  return (
    <div className="panel-box">
      <div className="label">ENERGY // TACTICAL CARDS</div>
      <div className="energy-row">
        {Array.from({ length: MAX_ENERGY }).map((_, i) => (
          <div key={i} className={"energy-pip" + (i < energy ? " filled" : "")} />
        ))}
      </div>
      <div>
        {hand.map((card, idx) => {
          const affordable = card.cost <= energy && phase === "player";
          return (
            <div
              key={idx}
              className={"card" + (affordable ? "" : " disabled") + (armedIdx === idx ? " armed" : "")}
              onClick={() => affordable && onArm(idx)}
            >
              <div className="card-top">
                <span className="card-name">{card.name}</span>
                <span className="card-cost">{card.cost}</span>
              </div>
              <div className="card-desc">{card.desc}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
