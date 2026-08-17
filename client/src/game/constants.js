export const COLS = 7;
export const ROWS = 6;
export const OBSTACLES = new Set(["3,1", "3,4", "2,3", "4,2"]);

export function key(x, y) {
  return x + "," + y;
}

export function makeInitialUnits() {
  return [
    { id: "vega", name: "VEGA", role: "ASSAULT", team: "player", hp: 12, maxHp: 12, atk: 4, move: 3, range: 3, sym: "V", x: 0, y: 2, alive: true, acted: false, atkBuff: 0, shield: false },
    { id: "iris", name: "IRIS", role: "SNIPER", team: "player", hp: 8, maxHp: 8, atk: 6, move: 2, range: 5, sym: "I", x: 0, y: 0, alive: true, acted: false, atkBuff: 0, shield: false },
    { id: "nox", name: "NOX", role: "SUPPORT", team: "player", hp: 10, maxHp: 10, atk: 2, move: 3, range: 3, sym: "N", x: 0, y: 4, alive: true, acted: false, atkBuff: 0, shield: false },
    { id: "scrap1", name: "SCRAP-01", role: "HOSTILE", team: "enemy", hp: 6, maxHp: 6, atk: 3, move: 2, range: 2, sym: "01", x: 6, y: 0, alive: true, acted: false, atkBuff: 0, shield: false },
    { id: "scrap2", name: "SCRAP-02", role: "HOSTILE", team: "enemy", hp: 6, maxHp: 6, atk: 3, move: 2, range: 2, sym: "02", x: 6, y: 5, alive: true, acted: false, atkBuff: 0, shield: false },
    { id: "scrap3", name: "SCRAP-03", role: "HOSTILE", team: "enemy", hp: 8, maxHp: 8, atk: 2, move: 3, range: 2, sym: "03", x: 5, y: 2, alive: true, acted: false, atkBuff: 0, shield: false },
    { id: "brute", name: "BRUTE-X", role: "HOSTILE", team: "enemy", hp: 16, maxHp: 16, atk: 5, move: 1, range: 1, sym: "BX", x: 6, y: 3, alive: true, acted: false, atkBuff: 0, shield: false },
  ];
}

// Card effects are applied by the engine (see game/engine.js: applyCardEffect)
// so this file stays plain data (safe to serialize / reuse on a server later).
export const CARD_POOL = [
  { id: "overcharge", name: "OVERCHARGE", cost: 1, target: "ally", desc: "Target ally deals +3 damage on their next attack this round." },
  { id: "patch", name: "NANITE PATCH", cost: 1, target: "ally", desc: "Restore 4 HP to target ally." },
  { id: "barrier", name: "BARRIER FIELD", cost: 1, target: "ally", desc: "Target ally gains a shield that absorbs the next hit." },
  { id: "surge", name: "ADRENAL SURGE", cost: 2, target: "ally", desc: "Target ally becomes ready to act again this round." },
  { id: "suppress", name: "SUPPRESSING FIRE", cost: 2, target: "enemy", desc: "Deal 3 dmg to target hostile, 1 dmg to adjacent hostiles." },
];

export const MAX_ENERGY = 3;
