import { useState } from "react";

export default function Overlay({ result, round, mission, onRestart, onBriefing, onSubmitScore, submitted }) {
  const [name, setName] = useState("");
  if (!result) return null;

  const isWin = result === "win";

  return (
    <div className={"overlay show " + (isWin ? "win" : "lose")}>
      <div className="box">
        <h2>{isWin ? "VICTORY" : "SQUAD DOWN"}</h2>
        <p>
          {isWin
            ? `${mission?.name || "Sector"} secured in ${round} rounds.`
            : "Vanguard unit lost. Mission failed."}
        </p>

        {isWin && !submitted && (
          <div className="score-row">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="CALLSIGN"
              maxLength={16}
            />
            <button className="btn" onClick={() => name.trim() && onSubmitScore(name.trim(), round)}>
              LOG RUN
            </button>
          </div>
        )}
        {isWin && submitted && <p className="logged">Run logged on-device.</p>}

        <div className="overlay-actions">
          <button className="btn" onClick={onRestart}>
            REDEPLOY
          </button>
          <button className="btn" onClick={onBriefing}>
            BRIEFING
          </button>
        </div>
      </div>
    </div>
  );
}
