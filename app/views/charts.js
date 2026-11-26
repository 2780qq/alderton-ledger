// The charts: a monthly bar for money in and out, a donut for where the month went, and a progress
// bar for each goal. Each returns SVG markup, so the pages carry no canvas and no image files.
import { CATEGORIES, money } from '../lib/budget.js';

const BY_ID = new Map(CATEGORIES.map((c) => [c.id, c]));

function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

/**
 * A bar per month: income up from the baseline, spending down from it, and the net printed above.
 * The scale is shared, so a month's bar is comparable with every other month's.
 */
export function monthBars(series, { width = 960, height = 260 } = {}) {
  const padL = 52, padR = 12, padT = 22, padB = 30;
  const w = width - padL - padR, h = height - padT - padB;
  const peak = Math.max(...series.map((s) => Math.max(s.income, s.spend)), 1);
  const slot = w / series.length;
  const bw = Math.min(44, slot * 0.5);
  const mid = padT + h * 0.42;

  const parts = [];
  // the gridlines and their labels
  for (let g = 0; g <= 2; g++) {
    const v = (peak * g) / 2;
    const y = mid - (v / peak) * (mid - padT);
    parts.push(`<line x1="${padL}" y1="${y.toFixed(1)}" x2="${padL + w}" y2="${y.toFixed(1)}" stroke="#cfc7b6" stroke-width="1"/>`);
    parts.push(`<text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="10" fill="#6b6252" font-family="ui-monospace,monospace">${money(v)}</text>`);
  }
  parts.push(`<line x1="${padL}" y1="${mid}" x2="${padL + w}" y2="${mid}" stroke="#8a7f6a" stroke-width="1.2"/>`);

  series.forEach((s, i) => {
    const cx = padL + slot * i + slot / 2;
    const ih = (s.income / peak) * (mid - padT);
    const sh = (s.spend / peak) * (padT + h - mid);
    parts.push(`<rect x="${(cx - bw - 3).toFixed(1)}" y="${(mid - ih).toFixed(1)}" width="${bw}" height="${ih.toFixed(1)}" fill="#4a8a6a"/>`);
    parts.push(`<rect x="${(cx + 3).toFixed(1)}" y="${mid}" width="${bw}" height="${sh.toFixed(1)}" fill="#b5603c"/>`);
    const net = s.net;
    parts.push(`<text x="${cx.toFixed(1)}" y="${(mid - Math.max(ih, 0) - 8).toFixed(1)}" text-anchor="middle" font-size="10" fill="${net >= 0 ? '#2f6b5a' : '#a8453a'}" font-family="ui-monospace,monospace">${money(net, true)}</text>`);
    const [y, m] = s.month.split('-');
    const nm = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][Number(m) - 1];
    parts.push(`<text x="${cx.toFixed(1)}" y="${height - 10}" text-anchor="middle" font-size="10.5" fill="#6b6252" font-family="ui-monospace,monospace">${nm}</text>`);
  });

  return `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="Money in and out by month">
    ${parts.join('')}
  </svg>
  <div class="legend"><span><i style="background:#4a8a6a"></i>money in</span><span><i style="background:#b5603c"></i>money out</span></div>`;
}

/**
 * A donut of the month's spending by category. Each arc keeps its category's own colour, so the
 * donut and the list beside it read as one picture.
 */
export function spendDonut(lines, { size = 220 } = {}) {
  const total = lines.reduce((a, l) => a + l.spent, 0);
  if (total <= 0) return '';
  const r = size / 2 - 14, cx = size / 2, cy = size / 2;
  let angle = -Math.PI / 2;
  const arcs = [];
  for (const l of lines) {
    if (l.spent <= 0) continue;
    const sweep = (l.spent / total) * Math.PI * 2;
    const x1 = cx + Math.cos(angle) * r, y1 = cy + Math.sin(angle) * r;
    const x2 = cx + Math.cos(angle + sweep) * r, y2 = cy + Math.sin(angle + sweep) * r;
    const big = sweep > Math.PI ? 1 : 0;
    arcs.push(`<path d="M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${big} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}" fill="none" stroke="${l.color}" stroke-width="26"/>`);
    angle += sweep;
  }
  return `<svg class="donut" viewBox="0 0 ${size} ${size}" role="img" aria-label="Spending by category">
    ${arcs.join('')}
    <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="11" fill="#6b6252" font-family="ui-monospace,monospace">SPENT</text>
    <text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="19" fill="#23281f" font-family="Georgia, serif" font-weight="700">${money(total)}</text>
  </svg>`;
}

/** A goal's progress bar, with what is saved and what is left. */
export function goalBar(goal, fmt) {
  const pct = Math.round(goal.pct * 100);
  return `<div class="goal">
    <div class="ghead"><span class="gname">${esc(goal.name)}</span><span class="gpct">${pct}%</span></div>
    <div class="gtrack"><div class="gfill" style="width:${pct}%"></div></div>
    <div class="gfoot">
      <span>${fmt(goal.saved)} saved of ${fmt(goal.target)}</span>
      <span>${fmt(goal.left)} to go · ${fmt(goal.perMonth)} a month by ${goal.by}</span>
    </div>
  </div>`;
}

/** A category's budget bar: green under, ochre close to the line, red over. */
export function budgetBar(line, fmt) {
  if (line.budget === null) {
    return `<div class="brow"><span class="bname">${esc(line.name)}</span>
      <span class="btrack"><span class="bfill" style="width:100%;background:#cfc7b6"></span></span>
      <span class="bnum">${fmt(line.spent)} <em>unbudgeted</em></span></div>`;
  }
  const pct = Math.min(100, Math.round(line.used * 100));
  const col = line.over ? '#a8453a' : line.used > 0.85 ? '#a8752f' : '#4a8a6a';
  return `<div class="brow"><span class="bname">${esc(line.name)}</span>
    <span class="btrack"><span class="bfill" style="width:${pct}%;background:${col}"></span></span>
    <span class="bnum ${line.over ? 'over' : ''}">${fmt(line.spent)} <em>of ${fmt(line.budget)}</em></span></div>`;
}

export { BY_ID };
