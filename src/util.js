// Small shared helpers.

export function addCash(game, amount) {
  const p = game.player;
  if (!p) return;
  p.cash = Math.max(0, Math.round(p.cash + amount));
}

export function fmtCash(n) {
  return '₹ ' + Math.round(n).toLocaleString('en-IN');
}

export function dist2D(ax, az, bx, bz) {
  return Math.hypot(ax - bx, az - bz);
}
