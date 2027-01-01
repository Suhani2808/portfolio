// SquaredUp OS: one agent, a separate room for every client.
// Every tool takes one room and nothing else, so it has no way to read another client.

export const rs = n => '₹' + Math.round(n).toLocaleString('en-IN');
const sum = (a, f) => a.reduce((t, x) => t + f(x), 0);
export const THEMES = { gap: 'Name the gap', idea: 'Repeat the idea', after: 'Show the after', proof: 'Show the proof', offer: 'Make the offer' };
export const PACKS = {
  test: { name: 'Paid test', posts: 0, reels: 0, stories: 0, ads: 6, creators: 0, tools: ['audit', 'ads', 'website', 'report'] },
  social: { name: 'Social retainer', posts: 14, reels: 10, stories: 20, ads: 0, creators: 3, tools: ['audit', 'calendar', 'creators', 'website', 'report'] },
  full: { name: 'Social + performance', posts: 14, reels: 10, stories: 20, ads: 6, creators: 4, tools: ['audit', 'calendar', 'creators', 'ads', 'linkedin', 'website', 'report'] },
};
export const TOOL = { audit: 'Audit', calendar: 'Grid and calendar', creators: 'Creators', ads: 'Meta ads', linkedin: 'Founder LinkedIn', website: 'Website', report: 'Client report' };

/* ---------- Rooms ---------- */
const freeze = o => { if (o && typeof o === 'object') { Object.values(o).forEach(freeze); Object.freeze(o); } return o; };
/** A read-only copy of one client. The list of clients is never passed on. */
export function room(clients, id) { const c = clients.find(c => c.id === id); if (!c) throw Error('No such client'); return freeze(structuredClone(c)); }

const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const has = (text, name) => new RegExp(`(^|[^\\p{L}\\p{N}])${esc(name)}($|[^\\p{L}\\p{N}])`, 'iu').test(text);
export const named = (text, clients) => clients.filter(c => has(text, c.name) || has(text, c.handle) || (c.short && has(text, c.short)));

const CLAIMS = /\b(guaranteed?|100%|cures?|clinically proven|no side effects|miracle|best in (india|the world)|risk[- ]free|permanent(ly)?)\b/i;
const numbers = t => (t.match(/\d[\d,]*(?:\.\d+)?/g) || []).map(n => n.replace(/,/g, '').replace(/\.0+$/, ''));
/** Checks any words before they reach the approval list. `others` holds only names, never client data. */
export function guard(text, r, others = [], extra = '') {
  const out = [];
  for (const n of others) if (n && has(text, n)) out.push('It mentions another client.');
  const c = text.match(CLAIMS); if (c) out.push(`It makes a claim you would have to prove: “${c[0]}”.`);
  for (const w of r.avoid || []) if (w && has(text, w)) out.push(`${r.name} asked us never to say “${w}”.`);
  const ok = new Set(numbers([r.name, r.price, r.offer, r.idea, r.gap, r.after, r.product, ...(r.facts || []), extra].join(' ')));
  const bad = [...new Set(numbers(text).filter(n => !ok.has(n)))];
  if (bad.length) out.push(`The number ${bad.join(', ')} is not in this client’s facts.`);
  return [...new Set(out)];
}

/* ---------- Understanding an instruction ---------- */
const WANT = [['audit', /\b(audit|what('?s| is) working|analy[sz]e|review the (page|account|grid))\b/i], ['calendar', /\b(calendar|grid|posts?|reels?|stories|captions?|content|instagram)\b/i], ['creators', /\b(creators?|influencers?|ugc|collab\w*)\b/i], ['ads', /\b(ads?|meta|roas|campaigns?|performance|budget)\b/i], ['linkedin', /\b(linkedin|founder)\b/i], ['website', /\b(website|site|web ?page|landing|store)\b/i], ['report', /\b(report|results|summary)\b/i]];
/** Finds the client and the work in one sentence. Two clients at once is refused, by design. */
export function understand(text, clients, current) {
  const who = named(text, clients);
  if (who.length > 1) return { ask: `That names ${who.map(c => c.name).join(' and ')}. I work in one room at a time, so tell me which one.` };
  const id = who[0]?.id ?? current, c = clients.find(c => c.id === id), pack = PACKS[c.pack].tools;
  let tools = WANT.filter(([, re]) => re.test(text)).map(([t]) => t);
  if (/\b(everything|whole month|full month|plan (the|this|next) month|month|all of it)\b/i.test(text) || !tools.length && /\b(start|begin|run|go|plan)\b/i.test(text)) tools = [...pack];
  if (!tools.length) return { id, ask: 'Tell me what to make: a grid and calendar, a website, Meta ads, creators, LinkedIn posts, a report, or the whole month.' };
  const extra = tools.filter(t => !pack.includes(t));
  return { id, tools: tools.filter(t => pack.includes(t)), extra, switched: id !== current };
}

/* ---------- Week 1: audit ---------- */
export function audit(r) {
  const P = r.posts, all = sum(P, p => p.saves + p.shares) / Math.max(1, sum(P, p => p.reach));
  const by = key => [...new Set(P.map(p => p[key]))].map(k => { const g = P.filter(p => p[key] === k), reach = sum(g, p => p.reach); return { k, n: g.length, reach, rate: reach ? sum(g, p => p.saves + p.shares) / reach : 0 }; }).sort((a, b) => b.rate - a.rate);
  const themes = by('theme'), formats = by('format'), enough = P.length >= 8;
  return { n: P.length, rate: all, themes, formats, enough, best: themes[0]?.k ?? 'gap', weak: themes.at(-1)?.k, format: formats[0]?.k ?? 'Reel' };
}

/* ---------- Week 2: grid and calendar ---------- */
const LINES = {
  gap: r => [`“${r.gap}”`, `Say yes if you feel this: “${r.gap}”`, `We hear this a lot: “${r.gap}”`, `If “${r.gap}” sounds like you, this one is yours.`],
  idea: r => [r.idea, `${r.idea} That is the whole brief.`, `One idea, every time: ${r.idea}`],
  after: r => [r.after, `What it looks like after: ${r.after}`, `A day with ${r.product}: ${r.after}`, `Tag someone who needs this: ${r.after}`],
  proof: r => r.facts.map(f => `${f}.`).concat(r.facts.map(f => `Look closer. ${f}.`)),
  offer: r => [`${cap(r.product)}, ${rs(r.price)}. ${r.offer}`, `${r.offer} ${cap(r.product)} at ${rs(r.price)}.`],
};
const cap = s => s[0].toUpperCase() + s.slice(1);
/** More of what people already save and share, but every idea still gets seen. */
export function mix(a, n) {
  const order = [...new Set([...a.themes.map(t => t.k), ...Object.keys(THEMES)])], w = order.map((_, i) => [5, 4, 3, 2, 2][i] ?? 1), tot = sum(w, x => x);
  const c = w.map(x => Math.max(1, Math.round(x / tot * n))); while (sum(c, x => x) > n) c[c.indexOf(Math.max(...c))]--; while (sum(c, x => x) < n) c[0]++;
  const left = order.map((k, i) => ({ k, n: c[i] })), out = [];
  while (out.length < n) { const pool = left.filter(x => x.n && x.k !== out.at(-1)); const pick = (pool.length ? pool : left.filter(x => x.n)).sort((x, y) => y.n - x.n)[0]; pick.n--; out.push(pick.k); }
  return out;
}
/** `month` is YYYY-MM. Posts and reels share the grid, stories run on most days. */
export function calendar(r, month) {
  const p = PACKS[r.pack], a = audit(r), n = p.posts + p.reels, [y, m] = month.split('-').map(Number), days = new Date(Date.UTC(y, m, 0)).getUTCDate(), seen = {};
  const avoid = t => (r.avoid || []).some(w => w && has(t, w));
  const line = k => { const L = LINES[k](r).filter(t => !avoid(t)), i = seen[k] = (seen[k] ?? -1) + 1; return L.length ? L[i % L.length] : r.idea; };
  const fmt = Array.from({ length: n }, (_, i) => Math.floor((i + 1) * p.reels / n) > Math.floor(i * p.reels / n) ? 'Reel' : 'Post');
  const feed = mix(a, n).map((theme, i) => ({ day: Math.min(days, 1 + Math.floor(i * days / n)), format: fmt[i], theme, line: line(theme) }));
  const S = ['Poll', 'Behind the scenes', 'Repost a customer', 'Product close-up'];
  const stories = Array.from({ length: p.stories }, (_, i) => ({ day: 1 + Math.floor(i * days / p.stories), what: S[i % 4] }));
  return { month, days, feed, stories, best: a.best };
}

/* ---------- Creators ---------- */
export function creators(r) {
  const cap30 = r.budget * 0.3, want = PACKS[r.pack].creators || 3;
  const L = r.creators.map(c => {
    const talk = (c.comments + c.saves) / Math.max(1, c.views), quality = Math.min(1, talk / 0.04), value = Math.min(1, c.views / Math.max(1, c.fee) / 5);
    const score = Math.round(100 * (0.5 * c.fit / 100 + 0.35 * quality + 0.15 * value));
    const no = c.fit < 50 ? `Only ${c.fit}% of their audience matches` : talk < 0.01 ? 'Views, but few comments or saves' : c.fee > cap30 ? `Fee is over the ${rs(cap30)} limit for one creator` : '';
    return { ...c, talk, score, no };
  }).sort((a, b) => !!a.no - !!b.no || b.score - a.score);
  let left = want; for (const c of L) c.pick = !c.no && left-- > 0;
  return L;
}
export const brief = (r, c) => `Hi ${c.name}, we work with ${r.name}. We’d love one reel for ${r.product}.\n\nOpen with this feeling: “${r.gap}”\nThen show: ${r.after}\nPlease avoid: reading out a list of features${(r.avoid || []).length ? `, and the words ${r.avoid.join(', ')}` : ''}.\n\nThe fee would be ${rs(c.fee)}, including the right to run the reel as an ad. Does that work for you?`;

/* ---------- Week 3 and 4: Meta ads ---------- */
/** Keep, cut or wait. An ad is only cut after it has spent enough to have had a fair chance. */
export function ads(r) {
  const be = 1 / (r.margin / 100), fair = r.price * r.margin / 100 * 2;
  const L = r.ads.map(a => { const roas = a.spend ? a.sales / a.spend : 0, k = a.orders < 3 && a.spend < fair ? 'wait' : roas >= be ? 'keep' : 'cut'; return { ...a, roas, k, cpo: a.orders ? a.spend / a.orders : null }; }).sort((a, b) => b.roas - a.roas);
  const keep = L.filter(a => a.k === 'keep'), spend = sum(L, a => a.spend), sales = sum(L, a => a.sales), B = r.budget;
  const test = Math.round(B * (keep.length ? 0.3 : 1)), pool = B - test, top = B * 0.4, plan = [];
  let rem = pool, K = keep.map(a => ({ a, w: a.roas * Math.sqrt(a.orders) }));
  while (K.length && rem > 0) { const w = sum(K, x => x.w), big = K.find(x => rem * x.w / w > top); if (big) { plan.push({ n: big.a.name, amt: top }); rem -= top; K = K.filter(x => x !== big); } else { K.forEach(x => plan.push({ n: x.a.name, amt: rem * x.w / w })); rem = 0; } }
  const n = PACKS[r.pack].ads || 4, tests = mix(audit(r), n);
  return { be, L, spend, sales, orders: sum(L, a => a.orders), roas: spend ? sales / spend : 0, plan: plan.sort((a, b) => b.amt - a.amt), test: test + rem, tests: tests.map((t, i) => ({ theme: t, line: (x => x[i % x.length])(LINES[t](r)) })), budget: B };
}
function rows(t) { const R = []; let r = [], q = false, v = ''; t = t.replace(/^\uFEFF/, ''); for (let i = 0; i < t.length; i++) { const c = t[i]; if (q) { if (c === '"') { if (t[i + 1] === '"') { v += '"'; i++; } else q = false; } else v += c; } else if (c === '"') q = true; else if (c === ',') { r.push(v); v = ''; } else if (c === '\n' || c === '\r') { if (c === '\r' && t[i + 1] === '\n') i++; r.push(v); if (r.some(x => x.trim())) R.push(r); r = []; v = ''; } else v += c; } r.push(v); if (r.some(x => x.trim())) R.push(r); return R; }
/** Reads an export from Meta Ads Manager. */
export function metaCsv(text) {
  const [h = [], ...body] = rows(text), H = h.map(s => s.trim().toLowerCase()), at = (...n) => { for (const x of n) { const i = H.findIndex(s => s.startsWith(x)); if (i >= 0) return i; } return -1; };
  const c = { name: at('ad name', 'ad set name', 'campaign name'), spend: at('amount spent'), impr: at('impressions'), orders: at('purchases', 'results'), sales: H.findIndex(s => /conversion value|purchase value/.test(s)) };
  const miss = [['ad name', c.name], ['amount spent', c.spend], ['purchases', c.orders], ['purchases conversion value', c.sales]].filter(x => x[1] < 0).map(x => x[0]);
  if (miss.length) throw Error(`This file is missing: ${miss.join(', ')}. Export the Ads table from Meta Ads Manager with those columns.`);
  const num = s => { const n = parseFloat(String(s ?? '').replace(/[₹,\s]/g, '')); return Number.isFinite(n) ? n : 0; }, by = new Map();
  for (const r of body) { const n = (r[c.name] || '').trim(); if (!n || /^total/i.test(n)) continue; const o = by.get(n) ?? { name: n, spend: 0, impr: 0, orders: 0, sales: 0 }; for (const k of ['spend', 'impr', 'orders', 'sales']) if (c[k] >= 0) o[k] += num(r[c[k]]); by.set(n, o); }
  if (!by.size) throw Error('There are no ads in this file.');
  return [...by.values()];
}

/* ---------- LinkedIn ---------- */
export const linkedin = r => [
  { t: 'Why this brand exists', x: `People kept telling us the same thing: “${r.gap}”\n\nSo we built ${r.name} around one idea. ${r.idea}\n\nWhat would you have built for that?` },
  { t: 'What we got wrong', x: `A lesson from our own feed at ${r.name}.\n\nPosts about the product did less for us than posts about the person using it. People save what they see themselves in.\n\nWhat is the last brand post you saved?` },
  { t: 'How it is made', x: `Something most people don’t see about ${r.product}:\n\n${r.facts.map(f => '• ' + f).join('\n')}\n\nAsk me anything about how we do it.` },
];

/* ---------- Report ---------- */
export function report(r) {
  const a = audit(r), d = r.ads.length ? ads(r) : null, pc = x => (x * 100).toFixed(1) + '%', L = [];
  if (a.n) L.push(['What worked', `“${THEMES[a.best]}” posts got saved or shared most: ${pc(a.themes[0].rate)} of people reached, against ${pc(a.rate)} across the page.${a.enough ? '' : ' That is from only ' + a.n + ' posts, so treat it as a hint.'}`]);
  if (a.themes.length > 1) L.push(['What did not', `“${THEMES[a.weak]}” posts were lowest, at ${pc(a.themes.at(-1).rate)}.`]);
  if (d) { const cut = d.L.filter(x => x.k === 'cut').map(x => x.name); L.push(['Ads', `Spent ${rs(d.spend)}, and Meta counted ${d.orders} orders worth ${rs(d.sales)}: ${d.roas.toFixed(1)}x. ${r.name} breaks even at ${d.be.toFixed(1)}x.${cut.length ? ` Stop ${cut.join(' and ')}.` : ''}`]); }
  L.push(['What changes next month', `Make more “${THEMES[a.best]}” posts, mostly as ${a.format.toLowerCase()}s${d?.plan.length ? `, and put the most ad money behind ${d.plan[0].n}` : ''}.`]);
  L.push(['What we can’t tell yet', d ? 'Meta counts some orders that would have happened anyway. Compare with total store sales before raising the budget.' : 'This covers Instagram only. Share store orders to see what the posts brought in.']);
  return L;
}

/** The agent's working order for one room. */
export const planFor = (r, tools) => PACKS[r.pack].tools.filter(t => !tools || tools.includes(t)).filter(t => t !== 'ads' || r.ads.length || r.budget > 0);
