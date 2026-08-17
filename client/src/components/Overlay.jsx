import { useState } from "react";

export default function Overlay({ result, round, onRestart, onSubmitScore, submitted }) {
  const [name, setName] = useState("");
  if (!result) return null;

  const isWin = result === "win";

  return (
    <div className={"overlay show " + (isWin ? "win" : "lose")}>
      <div className="box">
        <h2>{isWin ? "VICTORY" : "SQUAD DOWN"}</h2>
        <p>{isWin ? "All hostiles neutralized. Sector secured." : "Vanguard unit lost. Mission failed."}</p>

        {isWin && !submitted && (
          <div style={{ marginBottom: 16 }}>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="CALLSIGN"
              maxLength={16}
              style={{
                background: "var(--panel-2)",
                border: "1px solid var(--line-bright)",
                color: "var(--text)",
                padding: "8px 10px",
                fontFamily: "inherit",
                fontSize: 12,
                letterSpacing: "0.08em",
                marginRight: 8,
                width: 140,
              }}
            />
            <button
              className="btn"
              onClick={() => name.trim() && onSubmitScore(name.trim(), round)}
              style={{ padding: "8px 14px" }}
            >
              LOG RUN
            </button>
          </div>
        )}
        {isWin && submitted && <p style={{ color: "var(--cyan)" }}>Run logged to command.</p>}

        <button className="btn" onClick={onRestart}>
          REDEPLOY
        </button>
      </div>
    </div>
  );
}
