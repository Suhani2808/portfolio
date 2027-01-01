// What the bot may read in one room: that client's files, its live numbers, and how SquaredUp works.
import { audit, ads, creators, rs, THEMES, PACKS } from './core.js';

/** From the SquaredUp brochure. The same for every client, so it holds no client data. */
export const HOUSE = [
  { id: 'sq-idea', title: 'What SquaredUp believes', text: 'People don’t buy a product. They buy the version of themselves that owns it. We find the gap a customer feels, name it repeatedly, show the after, and put money behind what lands.' },
  { id: 'sq-month', title: 'How a month runs', text: 'Week 1 is audit and direction. Week 2 is production, sent for approval in one batch. Week 3 is publishing, with ad money behind posts that already work. Week 4 is reading the results and adjusting.' },
  { id: 'sq-output', title: 'What a typical month includes', text: '12 to 16 feed posts, 8 to 12 reels, 20 or more stories, 4 to 8 ad creatives, 3 to 4 vetted creators, a shared calendar and one report with a call.' },
  { id: 'sq-creators', title: 'How we work with creators', text: 'We shortlist by audience fit and engagement, not follower count. Rates are agreed before a shoot. Each creator gets a brief, and we secure usage rights so the video can run as an ad.' },
  { id: 'sq-linkedin', title: 'LinkedIn for founders', text: 'Instagram sells the product. LinkedIn sells the company to investors, hires, retail buyers and partners. We draft 3 to 4 posts a week in the founder’s voice, and the founder approves them.' },
  { id: 'sq-packs', title: 'Ways to work with SquaredUp', text: 'A paid test is one campaign cycle with no commitment after it. The social retainer covers the calendar, design, community and creators, month to month. Social + performance adds the Meta ad account.' },
];
const pc = x => (x * 100).toFixed(1) + '%';
export function files(r) {
  const a = audit(r), out = [
    { id: 'brand', title: 'The brand in one line', text: `${r.name} sells ${r.product}. The gap: “${r.gap}” The idea: “${r.idea}” After buying: ${r.after}`, also: 'message positioning tagline slogan' },
    { id: 'price', title: 'Price and offer', text: `${r.product[0].toUpperCase() + r.product.slice(1)} costs ${rs(r.price)}. ${r.offer}`, also: 'cost rate charge' },
    { id: 'facts', title: 'Product facts', text: r.facts.join('. ') + '.', also: 'made where material ingredients origin' },
    { id: 'pack', title: 'Package and budget', text: `${r.name} is on ${PACKS[r.pack].name}. The ad budget is ${rs(r.budget)} a month, and the product margin is ${r.margin}%.`, also: 'plan retainer spend' },
    ...(r.avoid?.length ? [{ id: 'avoid', title: 'Words to avoid', text: `${r.name} never uses these words: ${r.avoid.join(', ')}.`, also: 'banned not allowed say vocabulary' }] : []),
    ...(r.docs || []).map(d => ({ ...d })),
  ];
  if (a.n) out.push({ id: 'audit', title: 'Which posts work', text: `“${THEMES[a.best]}” posts do best: ${pc(a.themes[0].rate)} of people reached save or share them. “${THEMES[a.weak]}” posts do worst, at ${pc(a.themes.at(-1).rate)}. This comes from ${a.n} posts.`, also: 'performing content engagement instagram best worst theme grid' });
  if (r.ads.length) { const d = ads(r), g = k => d.L.filter(x => x.k === k).map(x => x.name); out.push({ id: 'ads', title: 'Meta ad results', text: `Ads spent ${rs(d.spend)} and Meta counted ${d.orders} orders worth ${rs(d.sales)}, a ${d.roas.toFixed(1)}x return. Break-even is ${d.be.toFixed(1)}x.${g('keep').length ? ` Best ad: ${d.L[0].name}.` : ''}${g('cut').length ? ` Ads to stop: ${g('cut').join(', ')}.` : ''}`, also: 'roas campaign performance winning losing money facebook switch off kill' }); }
  if (r.creators.length) { const C = creators(r), p = C.filter(c => c.pick), n = C.filter(c => c.no); out.push({ id: 'creators', title: 'Creator shortlist', text: `Shortlisted: ${p.map(c => `${c.name} (${rs(c.fee)})`).join(', ')}.${n.length ? ` Not chosen: ${n.map(c => `${c.name}, ${c.no[0].toLowerCase() + c.no.slice(1)}`).join('; ')}.` : ''}`, also: 'influencer influencers ugc collaboration book hire fee rejected' }); }
  return [...out.map(d => ({ ...d, boost: 1.3 })), ...HOUSE];
}
export const FAMILIES = [['size', 'fit', 'sizing', 'small', 'large', 'xl'], ['return', 'refund', 'exchange', 'replace'], ['wash', 'clean', 'laundry', 'care'], ['price', 'cost', 'rate', 'charge', 'expensive'], ['customer', 'buyer', 'audience', 'buy', 'target'], ['deliver', 'delivery', 'ship', 'shipping', 'courier', 'arrive'], ['creator', 'influencer'], ['founder', 'owner'], ['launch', 'release', 'drop'], ['budget', 'spend', 'money'], ['taste', 'flavour', 'flavor'], ['smell', 'scent', 'fragrance'], ['stay', 'last', 'long', 'hour', 'longevity'], ['store', 'storage', 'keep', 'expire', 'shelf'], ['sold', 'stock', 'available', 'cafe', 'shop'], ['sample', 'trial', 'try', 'tester'], ['bulk', 'wholesale', 'case', 'party'], ['banned', 'avoid', 'never'], ['tone', 'voice', 'talk', 'sound'], ['cod', 'cash'], ['alcohol', 'alcoholic', 'booze', 'drunk'], ['sample', 'small', 'mini', 'tester'], ['work', 'perform', 'best'], ['men', 'women', 'unisex', 'gender', 'male', 'female'], ['made', 'produced', 'manufactured', 'origin', 'printed'], ['pack', 'package', 'plan', 'retainer', 'contract'], ['sweet', 'salty', 'sour', 'tart'], ['age', 'old', 'aged'], ['caption', 'copy', 'talk', 'writing'], ['city', 'place', 'location', 'area'], ['medium', 'usual', 'size'], ['include', 'cover', 'part'], ['worst', 'weakest', 'stop', 'losing'], ['approve', 'sign', 'agree'], ['day', 'time', 'soon', 'quickly']];
