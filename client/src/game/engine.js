import { COLS, ROWS, OBSTACLES, key } from "./constants";

export function dist(a, b) {
  return Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y));
}

export function inBounds(x, y) {
  return x >= 0 && x < COLS && y >= 0 && y < ROWS;
}

export function isObstacle(x, y) {
  return OBSTACLES.has(key(x, y));
}

export function unitAt(units, x, y) {
  return units.find((u) => u.alive && u.x === x && u.y === y);
}

export function reachableTiles(units, unit) {
  const result = [];
  const visited = new Map();
  visited.set(key(unit.x, unit.y), 0);
  const queue = [{ x: unit.x, y: unit.y, d: 0 }];
  while (queue.length) {
    const cur = queue.shift();
    if (cur.d >= unit.move) continue;
    const dirs = [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ];
    for (const [dx, dy] of dirs) {
      const nx = cur.x + dx;
      const ny = cur.y + dy;
      if (!inBounds(nx, ny)) continue;
      if (isObstacle(nx, ny)) continue;
      const occ = unitAt(units, nx, ny);
      if (occ && occ.id !== unit.id) continue;
      const k = key(nx, ny);
      if (visited.has(k) && visited.get(k) <= cur.d + 1) continue;
      visited.set(k, cur.d + 1);
      queue.push({ x: nx, y: ny, d: cur.d + 1 });
    }
  }
  visited.forEach((d, k) => {
    if (k === key(unit.x, unit.y)) return;
    const [x, y] = k.split(",").map(Number);
    result.push({ x, y });
  });
  return result;
}

export function attackableEnemies(units, unit) {
  return units
    .filter((e) => e.team !== unit.team && e.alive && dist(e, unit) <= unit.range)
    .map((e) => e.id);
}

export function coverReduction(x, y) {
  for (const [dx, dy] of [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ]) {
    if (isObstacle(x + dx, y + dy)) return 1;
  }
  return 0;
}

// Applies damage to a target inside a units array, returns a NEW units array
// plus metadata describing what happened (for log lines + floating text).
export function dealDamage(units, targetId, amount) {
  return units.map((u) => {
    if (u.id !== targetId) return u;
    let dmg = Math.max(1, amount - coverReduction(u.x, u.y));
    let shieldAbsorbed = false;
    if (u.shield) {
      shieldAbsorbed = true;
      dmg = 0;
    }
    const hp = Math.max(0, u.hp - dmg);
    return {
      ...u,
      hp,
      shield: u.shield ? false : u.shield,
      alive: hp > 0,
      _lastDmg: dmg,
      _shieldAbsorbed: shieldAbsorbed,
    };
  });
}

export function applyCardEffect(units, card, targetId) {
  let nextUnits = units;
  const events = [];
  const target = units.find((u) => u.id === targetId);
  if (!target) return { units, events };

  switch (card.id) {
    case "overcharge":
      nextUnits = units.map((u) => (u.id === targetId ? { ...u, atkBuff: (u.atkBuff || 0) + 3 } : u));
      events.push(`${target.name} is OVERCHARGED. +3 dmg next hit.`);
      break;
    case "patch": {
      const healed = Math.min(target.maxHp, target.hp + 4) - target.hp;
      nextUnits = units.map((u) => (u.id === targetId ? { ...u, hp: Math.min(u.maxHp, u.hp + 4), _lastHeal: healed } : u));
      events.push(`${target.name} patched for ${healed} HP.`);
      break;
    }
    case "barrier":
      nextUnits = units.map((u) => (u.id === targetId ? { ...u, shield: true } : u));
      events.push(`${target.name} raised a barrier field.`);
      break;
    case "surge":
      nextUnits = units.map((u) => (u.id === targetId ? { ...u, acted: false } : u));
      events.push(`${target.name} surges — ready to act again!`);
      break;
    case "suppress": {
      nextUnits = dealDamage(units, targetId, 3);
      const splashTargets = units.filter((e) => e.team === "enemy" && e.alive && e.id !== targetId && dist(e, target) <= 1);
      splashTargets.forEach((e) => {
        nextUnits = dealDamage(nextUnits, e.id, 1);
      });
      events.push(`Suppressing fire rakes the sector.`);
      break;
    }
    default:
      break;
  }
  return { units: nextUnits, events };
}

// Decide (and execute) one enemy unit's move + attack. Returns new units array + log lines.
export function enemyAct(units, enemyId) {
  const events = [];
  let nextUnits = units;
  const enemy = nextUnits.find((u) => u.id === enemyId);
  if (!enemy || !enemy.alive) return { units: nextUnits, events };

  const playerTargets = nextUnits.filter((u) => u.team === "player" && u.alive);
  if (playerTargets.length === 0) return { units: nextUnits, events };

  let nearest = playerTargets.reduce((a, b) => (dist(enemy, a) < dist(enemy, b) ? a : b));

  const tiles = reachableTiles(nextUnits, enemy);
  tiles.push({ x: enemy.x, y: enemy.y });
  const best = tiles.reduce((a, b) => (dist({ x: b.x, y: b.y }, nearest) < dist({ x: a.x, y: a.y }, nearest) ? b : a));

  nextUnits = nextUnits.map((u) => (u.id === enemyId ? { ...u, x: best.x, y: best.y } : u));

  const movedEnemy = nextUnits.find((u) => u.id === enemyId);
  const aliveTargets = nextUnits.filter((u) => u.team === "player" && u.alive);
  if (aliveTargets.length === 0) return { units: nextUnits, events };
  const target = aliveTargets.reduce((a, b) => (dist(movedEnemy, a) < dist(movedEnemy, b) ? a : b));

  if (dist(movedEnemy, target) <= movedEnemy.range) {
    nextUnits = dealDamage(nextUnits, target.id, movedEnemy.atk);
    const dealt = nextUnits.find((u) => u.id === target.id)._lastDmg;
    events.push(`${movedEnemy.name} strikes ${target.name} for ${dealt} dmg.`);
    if (!nextUnits.find((u) => u.id === target.id).alive) {
      events.push(`${target.name} is neutralized.`);
    }
  } else {
    events.push(`${movedEnemy.name} advances.`);
  }

  return { units: nextUnits, events };
}
