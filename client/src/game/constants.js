export const COLS = 7;
export const ROWS = 6;

export const OBSTACLES = new Set(["3,1", "3,4", "2,3", "4,2"]);

export function key(x, y) {
  return x + "," + y;
}

export function setObstacles(list) {
  OBSTACLES.clear();
  (list || []).forEach((k) => OBSTACLES.add(k));
}

const BASE_SQUAD = [
  { id: "vega", name: "VEGA", role: "ASSAULT", team: "player", hp: 12, maxHp: 12, atk: 4, move: 3, range: 3, sym: "V", x: 0, y: 2 },
  { id: "iris", name: "IRIS", role: "SNIPER", team: "player", hp: 8, maxHp: 8, atk: 6, move: 2, range: 5, sym: "I", x: 0, y: 0 },
  { id: "nox", name: "NOX", role: "SUPPORT", team: "player", hp: 10, maxHp: 10, atk: 2, move: 3, range: 3, sym: "N", x: 0, y: 4 },
];

function unit(extra) {
  return { alive: true, acted: false, atkBuff: 0, shield: false, ...extra };
}

export const MISSIONS = [
  {
    id: "sector-7",
    code: "OP-07",
    name: "SECTOR 7",
    subtitle: "Scrap patrol",
    briefing: "Clear the inbound lane. Three scrap drones and a brute holding the far wall.",
    obstacles: ["3,1", "3,4", "2,3", "4,2"],
    players: [
      { ...BASE_SQUAD[0] },
      { ...BASE_SQUAD[1] },
      { ...BASE_SQUAD[2] },
    ],
    enemies: [
      { id: "scrap1", name: "SCRAP-01", role: "HOSTILE", team: "enemy", hp: 6, maxHp: 6, atk: 3, move: 2, range: 2, sym: "01", x: 6, y: 0 },
      { id: "scrap2", name: "SCRAP-02", role: "HOSTILE", team: "enemy", hp: 6, maxHp: 6, atk: 3, move: 2, range: 2, sym: "02", x: 6, y: 5 },
      { id: "scrap3", name: "SCRAP-03", role: "HOSTILE", team: "enemy", hp: 8, maxHp: 8, atk: 2, move: 3, range: 2, sym: "03", x: 5, y: 2 },
      { id: "brute", name: "BRUTE-X", role: "HOSTILE", team: "enemy", hp: 16, maxHp: 16, atk: 5, move: 1, range: 1, sym: "BX", x: 6, y: 3 },
    ],
  },
  {
    id: "foundry",
    code: "OP-12",
    name: "FOUNDRY",
    subtitle: "Heat corridor",
    briefing: "Narrow foundry floor. Brutes in cover, drones on the flanks. Do not stand in the open.",
    obstacles: ["1,2", "1,3", "3,0", "3,5", "5,2", "5,3"],
    players: [
      { ...BASE_SQUAD[0], x: 0, y: 1 },
      { ...BASE_SQUAD[1], x: 0, y: 3 },
      { ...BASE_SQUAD[2], x: 0, y: 5 },
    ],
    enemies: [
      { id: "scrap1", name: "SCRAP-11", role: "HOSTILE", team: "enemy", hp: 7, maxHp: 7, atk: 3, move: 2, range: 2, sym: "11", x: 6, y: 0 },
      { id: "scrap2", name: "SCRAP-12", role: "HOSTILE", team: "enemy", hp: 7, maxHp: 7, atk: 3, move: 2, range: 2, sym: "12", x: 6, y: 5 },
      { id: "brute1", name: "BRUTE-A", role: "HOSTILE", team: "enemy", hp: 14, maxHp: 14, atk: 5, move: 1, range: 1, sym: "BA", x: 4, y: 2 },
      { id: "brute2", name: "BRUTE-B", role: "HOSTILE", team: "enemy", hp: 14, maxHp: 14, atk: 5, move: 1, range: 1, sym: "BB", x: 4, y: 3 },
    ],
  },
  {
    id: "ridge",
    code: "OP-19",
    name: "RIDGE LINE",
    subtitle: "Sniper nest",
    briefing: "Long sight lines. Their marksmen outrange VEGA. Use cover and IRIS.",
    obstacles: ["2,1", "2,4", "4,1", "4,4", "3,2", "3,3"],
    players: [
      { ...BASE_SQUAD[0], x: 0, y: 2, hp: 13, maxHp: 13 },
      { ...BASE_SQUAD[1], x: 1, y: 0, hp: 9, maxHp: 9 },
      { ...BASE_SQUAD[2], x: 1, y: 5, hp: 11, maxHp: 11 },
    ],
    enemies: [
      { id: "mark1", name: "MARK-01", role: "HOSTILE", team: "enemy", hp: 7, maxHp: 7, atk: 5, move: 1, range: 5, sym: "M1", x: 6, y: 0 },
      { id: "mark2", name: "MARK-02", role: "HOSTILE", team: "enemy", hp: 7, maxHp: 7, atk: 5, move: 1, range: 5, sym: "M2", x: 6, y: 5 },
      { id: "scrap1", name: "SCRAP-21", role: "HOSTILE", team: "enemy", hp: 8, maxHp: 8, atk: 3, move: 3, range: 2, sym: "21", x: 5, y: 2 },
      { id: "scrap2", name: "SCRAP-22", role: "HOSTILE", team: "enemy", hp: 8, maxHp: 8, atk: 3, move: 3, range: 2, sym: "22", x: 5, y: 3 },
    ],
  },
  {
    id: "core",
    code: "OP-30",
    name: "CORE VAULT",
    subtitle: "Command strike",
    briefing: "Overlord sits on the vault. Clear the screen then crack the core. This is the campaign.",
    obstacles: ["2,0", "2,5", "3,2", "3,3", "4,1", "4,4"],
    players: [
      { ...BASE_SQUAD[0], x: 0, y: 1, hp: 14, maxHp: 14, atk: 5 },
      { ...BASE_SQUAD[1], x: 0, y: 3, hp: 10, maxHp: 10, atk: 7 },
      { ...BASE_SQUAD[2], x: 0, y: 5, hp: 12, maxHp: 12, atk: 3 },
    ],
    enemies: [
      { id: "guard1", name: "GUARD-L", role: "HOSTILE", team: "enemy", hp: 10, maxHp: 10, atk: 4, move: 2, range: 2, sym: "GL", x: 5, y: 0 },
      { id: "guard2", name: "GUARD-R", role: "HOSTILE", team: "enemy", hp: 10, maxHp: 10, atk: 4, move: 2, range: 2, sym: "GR", x: 5, y: 5 },
      { id: "brute", name: "BRUTE-X", role: "HOSTILE", team: "enemy", hp: 16, maxHp: 16, atk: 5, move: 1, range: 1, sym: "BX", x: 4, y: 3 },
      { id: "overlord", name: "OVERLORD", role: "HOSTILE", team: "enemy", hp: 22, maxHp: 22, atk: 6, move: 2, range: 3, sym: "OL", x: 6, y: 2 },
    ],
  },
];

export function makeUnits(mission) {
  const m = mission || MISSIONS[0];
  return [...m.players, ...m.enemies].map((u) => unit({ ...u }));
}

export function makeInitialUnits() {
  return makeUnits(MISSIONS[0]);
}

export const CARD_POOL = [
  { id: "overcharge", name: "OVERCHARGE", cost: 1, target: "ally", desc: "Target ally deals +3 damage on their next attack this round." },
  { id: "patch", name: "NANITE PATCH", cost: 1, target: "ally", desc: "Restore 4 HP to target ally." },
  { id: "barrier", name: "BARRIER FIELD", cost: 1, target: "ally", desc: "Target ally gains a shield that absorbs the next hit." },
  { id: "surge", name: "ADRENAL SURGE", cost: 2, target: "ally", desc: "Target ally becomes ready to act again this round." },
  { id: "suppress", name: "SUPPRESSING FIRE", cost: 2, target: "enemy", desc: "Deal 3 dmg to target hostile, 1 dmg to adjacent hostiles." },
];

export const MAX_ENERGY = 3;

const LB_KEY = "vanguard_command_lb_v1";
const PROG_KEY = "vanguard_command_prog_v1";

export function loadLeaderboard() {
  try {
    const raw = localStorage.getItem(LB_KEY);
    const data = raw ? JSON.parse(raw) : [];
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export function saveLeaderboard(entries) {
  const next = [...entries]
    .sort((a, b) => a.round - b.round || a.name.localeCompare(b.name))
    .slice(0, 8);
  try {
    localStorage.setItem(LB_KEY, JSON.stringify(next));
  } catch {
    /* ignore quota */
  }
  return next;
}

export function loadProgress() {
  try {
    const raw = localStorage.getItem(PROG_KEY);
    const data = raw ? JSON.parse(raw) : {};
    return {
      unlocked: typeof data.unlocked === "number" ? data.unlocked : 1,
      best: data.best && typeof data.best === "object" ? data.best : {},
    };
  } catch {
    return { unlocked: 1, best: {} };
  }
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(PROG_KEY, JSON.stringify(progress));
  } catch {
    /* ignore */
  }
}
