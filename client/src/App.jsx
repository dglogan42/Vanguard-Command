import { useState, useEffect, useCallback } from "react";
import Header from "./components/Header";
import Grid from "./components/Grid";
import UnitInfo from "./components/UnitInfo";
import CardHand from "./components/CardHand";
import Log from "./components/Log";
import Overlay from "./components/Overlay";
import Leaderboard from "./components/Leaderboard";
import MissionSelect from "./components/MissionSelect";
import {
  CARD_POOL,
  MAX_ENERGY,
  MISSIONS,
  makeUnits,
  setObstacles,
  loadLeaderboard,
  saveLeaderboard,
  loadProgress,
  saveProgress,
} from "./game/constants";
import { reachableTiles, attackableEnemies, dealDamage, applyCardEffect, enemyAct } from "./game/engine";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function drawHand() {
  const hand = [];
  for (let i = 0; i < 3; i++) {
    hand.push(CARD_POOL[Math.floor(Math.random() * CARD_POOL.length)]);
  }
  return hand;
}

export default function App() {
  const [screen, setScreen] = useState("briefing");
  const [mission, setMission] = useState(MISSIONS[0]);
  const [progress, setProgress] = useState(() => loadProgress());
  const [round, setRound] = useState(1);
  const [phase, setPhase] = useState("player");
  const [units, setUnits] = useState(() => makeUnits(MISSIONS[0]));
  const [selectedId, setSelectedId] = useState(null);
  const [reachable, setReachable] = useState([]);
  const [targetableEnemies, setTargetableEnemies] = useState([]);
  const [armedIdx, setArmedIdx] = useState(null);
  const [energy, setEnergy] = useState(MAX_ENERGY);
  const [hand, setHand] = useState(drawHand());
  const [logEntries, setLogEntries] = useState([]);
  const [floats, setFloats] = useState({});
  const [gameOver, setGameOver] = useState(null);
  const [busy, setBusy] = useState(false);
  const [leaderboard, setLeaderboard] = useState(() => loadLeaderboard());
  const [submitted, setSubmitted] = useState(false);

  const addLog = useCallback((msg, cls) => {
    setLogEntries((prev) => [{ msg, cls: cls || "" }, ...prev].slice(0, 60));
  }, []);

  const flash = useCallback((unitId, text, isHeal) => {
    setFloats((prev) => ({ ...prev, [unitId]: { text, isHeal } }));
    setTimeout(() => {
      setFloats((prev) => {
        const next = { ...prev };
        delete next[unitId];
        return next;
      });
    }, 850);
  }, []);

  function deploy(nextMission) {
    setObstacles(nextMission.obstacles);
    setMission(nextMission);
    setRound(1);
    setUnits(makeUnits(nextMission));
    setPhase("player");
    setSelectedId(null);
    setReachable([]);
    setTargetableEnemies([]);
    setArmedIdx(null);
    setEnergy(MAX_ENERGY);
    setHand(drawHand());
    setLogEntries([{ msg: `— ${nextMission.code}: ${nextMission.name} —`, cls: "important" }]);
    setFloats({});
    setGameOver(null);
    setSubmitted(false);
    setBusy(false);
    setScreen("battle");
  }

  function abortToBriefing() {
    if (busy) return;
    setScreen("briefing");
    setGameOver(null);
    setBusy(false);
  }

  function checkGameOver(unitList) {
    const playersAlive = unitList.some((u) => u.team === "player" && u.alive);
    const enemiesAlive = unitList.some((u) => u.team === "enemy" && u.alive);
    if (!playersAlive) {
      setGameOver("lose");
      return true;
    }
    if (!enemiesAlive) {
      setGameOver("win");
      const idx = MISSIONS.findIndex((m) => m.id === mission.id);
      setProgress((prev) => {
        const unlocked = Math.max(prev.unlocked, idx + 2);
        const best = { ...prev.best };
        if (!best[mission.id] || round < best[mission.id]) best[mission.id] = round;
        const next = { unlocked: Math.min(unlocked, MISSIONS.length), best };
        saveProgress(next);
        return next;
      });
      return true;
    }
    return false;
  }

  function selectUnit(u) {
    if (phase !== "player" || gameOver || busy) return;
    if (u.team !== "player" || !u.alive || u.acted) return;
    setSelectedId(u.id);
    setReachable(reachableTiles(units, u));
    setTargetableEnemies(attackableEnemies(units, u));
    setArmedIdx(null);
  }

  function moveSelected(x, y) {
    const nextUnits = units.map((u) => (u.id === selectedId ? { ...u, x, y } : u));
    setUnits(nextUnits);
    const moved = nextUnits.find((u) => u.id === selectedId);
    setReachable([]);
    setTargetableEnemies(attackableEnemies(nextUnits, moved));
    addLog(`${moved.name} repositions.`);
  }

  function attackWith(target) {
    const attacker = units.find((u) => u.id === selectedId);
    if (!attacker) return;
    if (!attackableEnemies(units, attacker).includes(target.id)) return;
    const dmg = attacker.atk + (attacker.atkBuff || 0);
    let nextUnits = dealDamage(units, target.id, dmg);
    nextUnits = nextUnits.map((u) => (u.id === attacker.id ? { ...u, acted: true, atkBuff: 0 } : u));
    const hit = nextUnits.find((u) => u.id === target.id);
    if (hit._shieldAbsorbed) {
      addLog(`${target.name}'s barrier absorbs the hit.`);
    } else {
      flash(target.id, "-" + hit._lastDmg, false);
      addLog(`${attacker.name} fires on ${target.name} for ${hit._lastDmg} dmg.`);
    }
    if (!hit.alive) addLog(`${target.name} is neutralized.`, "important");
    setUnits(nextUnits);
    setSelectedId(null);
    setReachable([]);
    setTargetableEnemies([]);
    checkGameOver(nextUnits);
  }

  function waitSelected() {
    const nextUnits = units.map((u) => (u.id === selectedId ? { ...u, acted: true } : u));
    const u = units.find((x) => x.id === selectedId);
    setUnits(nextUnits);
    addLog(`${u.name} holds position.`);
    setSelectedId(null);
    setReachable([]);
    setTargetableEnemies([]);
  }

  function armCard(idx) {
    if (phase !== "player" || busy) return;
    setArmedIdx((prev) => (prev === idx ? null : idx));
    setSelectedId(null);
    setReachable([]);
    setTargetableEnemies([]);
  }

  function onUnitClick(u) {
    if (armedIdx !== null) {
      playCardOn(u);
      return;
    }
    if (u.team === "player") selectUnit(u);
    else if (targetableEnemies.includes(u.id)) attackWith(u);
  }

  function playCardOn(target) {
    const card = hand[armedIdx];
    if (!card || !target.alive) return;
    const wantsEnemy = card.target === "enemy";
    if (wantsEnemy && target.team !== "enemy") return;
    if (!wantsEnemy && target.team !== "player") return;

    const { units: nextUnits, events } = applyCardEffect(units, card, target.id);
    events.forEach((e) => addLog(e, "important"));

    const after = nextUnits.find((u) => u.id === target.id);
    if (after._lastHeal) flash(target.id, "+" + after._lastHeal, true);
    if (card.id === "suppress") {
      nextUnits.forEach((u) => {
        if (u._lastDmg) flash(u.id, "-" + u._lastDmg, false);
      });
    }

    setUnits(nextUnits);
    setEnergy((e) => e - card.cost);
    setHand((h) => h.filter((_, i) => i !== armedIdx));
    setArmedIdx(null);
    checkGameOver(nextUnits);
  }

  function startPlayerRound(unitList, roundNum) {
    setPhase("player");
    setUnits(unitList.map((u) => (u.team === "player" ? { ...u, acted: false } : u)));
    setEnergy(MAX_ENERGY);
    setHand(drawHand());
    setSelectedId(null);
    setReachable([]);
    setTargetableEnemies([]);
    setArmedIdx(null);
    addLog(`— ROUND ${roundNum}: squad phase —`, "important");
  }

  async function endPlayerTurn() {
    if (gameOver || busy) return;
    setBusy(true);
    const acted = units.map((u) => (u.team === "player" ? { ...u, acted: true } : u));
    setUnits(acted);
    setPhase("enemy");
    setSelectedId(null);
    setReachable([]);
    setTargetableEnemies([]);
    setArmedIdx(null);
    addLog("— hostile phase —", "enemy-turn");
    await sleep(500);

    let working = acted;
    const enemyIds = working.filter((u) => u.team === "enemy" && u.alive).map((u) => u.id);

    for (const id of enemyIds) {
      const current = working.find((u) => u.id === id);
      if (!current || !current.alive) continue;
      const { units: afterAct, events } = enemyAct(working, id);
      working = afterAct;
      setUnits(working);
      working.forEach((u) => {
        if (u._lastDmg) flash(u.id, "-" + u._lastDmg, false);
      });
      events.forEach((e) => addLog(e, "enemy-turn"));
      await sleep(420);
      if (checkGameOver(working)) {
        setBusy(false);
        return;
      }
    }

    const nextRound = round + 1;
    setRound(nextRound);
    startPlayerRound(working, nextRound);
    setBusy(false);
  }

  function restart() {
    deploy(mission);
  }

  function submitScore(name, roundsTaken) {
    const next = saveLeaderboard([...leaderboard, { name, round: roundsTaken, mission: mission.name }]);
    setLeaderboard(next);
    setSubmitted(true);
  }

  useEffect(() => {
    window.androidBack = function () {
      if (gameOver) {
        setGameOver(null);
        setScreen("briefing");
        return true;
      }
      if (screen === "battle") {
        if (busy) return true;
        setScreen("briefing");
        return true;
      }
      return false;
    };
    return () => {
      window.androidBack = null;
    };
  }, [screen, gameOver, busy]);

  const selectedUnit = units.find((u) => u.id === selectedId) || null;
  const armedCard = armedIdx !== null ? hand[armedIdx] : null;
  const enemiesLeft = units.filter((u) => u.team === "enemy" && u.alive).length;

  let hint = "Select a squad member to move and attack, or play a tactical card.";
  if (gameOver) hint = "";
  else if (phase !== "player") hint = "Hostiles are moving...";
  else if (armedCard) hint = `${armedCard.name} armed — tap a valid ${armedCard.target}.`;
  else if (selectedId) hint = "Tap a highlighted tile to move, or a red-outlined hostile to fire.";

  if (screen === "briefing") {
    return (
      <div className="wrap">
        <MissionSelect missions={MISSIONS} unlocked={progress.unlocked} best={progress.best} onDeploy={deploy} />
        <Leaderboard entries={leaderboard} loading={false} />
      </div>
    );
  }

  return (
    <div className="wrap">
      <Header round={round} phase={phase} enemiesLeft={enemiesLeft} mission={mission} onAbort={abortToBriefing} />
      <div className="layout">
        <div className="board-panel">
          <Grid
            units={units}
            reachable={reachable}
            targetableEnemies={targetableEnemies}
            armedCard={armedCard}
            selectedId={selectedId}
            onCellClick={moveSelected}
            onUnitClick={onUnitClick}
            floats={floats}
          />
          <div className="hint-bar">{hint}</div>
        </div>

        <div className="side">
          <UnitInfo unit={selectedUnit} onWait={waitSelected} />
          <CardHand hand={hand} energy={energy} phase={phase} armedIdx={armedIdx} onArm={armCard} />
          <div className="panel-box">
            <button className="btn end-turn" disabled={phase !== "player" || !!gameOver || busy} onClick={endPlayerTurn}>
              END ROUND
            </button>
          </div>
          <Log entries={logEntries} />
        </div>
      </div>

      <Overlay
        result={gameOver}
        round={round}
        mission={mission}
        onRestart={restart}
        onBriefing={abortToBriefing}
        onSubmitScore={submitScore}
        submitted={submitted}
      />
    </div>
  );
}
