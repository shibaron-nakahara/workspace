// 期間の指定をそろえる。
//   "24h" "7d" "30m"      → 今からさかのぼった時刻
//   "2026-12-01"          → その日の 0:00（日本時間）
//   "2026-12-01T09:00"    → 日本時間として読む
//   "2026-12-01T00:00:00Z" など時差つき → そのまま
export function toRfc3339(input, now = new Date()) {
  if (!input) return undefined;
  const s = String(input).trim();
  const rel = s.match(/^(\d+)\s*([mhdw])$/i);
  if (rel) {
    const n = Number(rel[1]);
    const unit = { m: 60e3, h: 3600e3, d: 86400e3, w: 7 * 86400e3 }[rel[2].toLowerCase()];
    return new Date(now.getTime() - n * unit).toISOString();
  }
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return new Date(`${s}T00:00:00+09:00`).toISOString();
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/.test(s)) return new Date(`${s}+09:00`).toISOString();
  const d = new Date(s);
  if (Number.isNaN(d.getTime())) throw new Error(`期間の指定が読めません: ${s}（例：24h・7d・2026-12-01）`);
  return d.toISOString();
}

// 返すときは日本時間でも添える
export function jst(iso) {
  if (!iso) return iso;
  return new Date(iso).toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo', hour12: false });
}
