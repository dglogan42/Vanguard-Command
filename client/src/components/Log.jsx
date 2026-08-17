export default function Log({ entries }) {
  return (
    <div className="panel-box">
      <div className="label">COMMS LOG</div>
      <div id="log">
        {entries.map((e, i) => (
          <div key={i} className={"entry " + (e.cls || "")}>
            {e.msg}
          </div>
        ))}
      </div>
    </div>
  );
}
