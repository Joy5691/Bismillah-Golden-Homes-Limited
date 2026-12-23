// Demo data layer. Everything is kept in this browser (localStorage).
// In the live system these functions call the server API instead.
import { PROJECTS } from './data.mjs';
const KEY = 'bgh-demo-v1';
let mem = null;
export const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const addM = (d, n) => { const x = new Date(d.getFullYear(), d.getMonth() + n, 1); x.setDate(Math.min(d.getDate(), new Date(x.getFullYear(), x.getMonth() + 1, 0).getDate())); return x; };
const roundK = v => Math.round(v / 1000) * 1000;

export function makePlan(price, bp, dp, months, start) {
  const bk = roundK(price * bp / 100), dn = roundK(price * dp / 100), rest = price - bk - dn, each = roundK(rest / months), out = [{ k: 'booking', due: iso(start), amt: bk, paid: 0 }];
  if (dn) out.push({ k: 'down', due: iso(addM(start, 1)), amt: dn, paid: 0 });
  for (let i = 1; i <= months; i++) out.push({ k: 'inst', n: i, due: iso(addM(start, i + 1)), amt: i === months ? rest - each * (months - 1) : each, paid: 0 });
  return out;
}

function seed() {
  let s = 41; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, now = new Date(), tenth = new Date(now.getFullYear(), now.getMonth(), 10);
  const db = { leads: [], units: {}, buyers: [], receipts: [], vouchers: [], suppliers: [], staff: [], progress: {}, tickets: [], capital: 25000000, seq: 0 };
  for (const p of PROJECTS) { const u = {}; for (let f = 1; f <= p.floors; f++) for (const c of ['A', 'B']) { const r = rnd(); u[c + f] = r < .3 ? 's' : r < .42 ? 'b' : 'a'; } db.units[p.id] = u; }
  db.progress = { 'momela-tower': { floor: 8, note: 'Brickwork on the 8th floor' }, 'rose-tower': { floor: 3, note: 'Casting the 3rd floor slab' }, 'famous-tower': { floor: 2, note: 'Columns for the 2nd floor' }, 'apon-tower': { floor: 1, note: 'Ground floor casting finished' } };
  const B = [['Kamrul Hasan', 'momela-tower', 'B5', 'Flat', 9800000, 20, 34, 0], ['Nusrat Jahan', 'rose-tower', 'A4', 'Land share', 5600000, 14, 36, 0], ['Abdul Matin', 'apon-tower', 'B7', 'Land share', 6100000, 11, 42, 2], ['Shirin Akter', 'momela-tower', 'A3', 'Flat', 9600000, 16, 30, 1], ['Rafiqul Islam', 'famous-tower', 'A6', 'Land share', 5200000, 9, 36, 0], ['Tanvir Ahmed', 'apon-tower', 'A2', 'Land share', 6000000, 7, 42, 0], ['Mahbuba Sultana', 'rose-tower', 'B2', 'Land share', 5500000, 12, 36, 3], ['Jahangir Alam', 'famous-tower', 'B4', 'Land share', 5250000, 5, 36, 0]];
  B.forEach(([name, pid, unit, type, price, ago, months, lag], i) => {
    const start = addM(tenth, -ago), plan = makePlan(price, 10, 20, months, start), id = 'C' + (101 + i), upto = iso(addM(now, -lag)); db.units[pid][unit] = 's';
    plan.forEach(x => { if (x.due <= upto) { x.paid = x.amt; db.receipts.push({ date: x.due, buyer: id, amt: x.amt, via: ['bKash', 'Bank transfer', 'Cash', 'Nagad'][Math.floor(rnd() * 4)], k: x.k, n: x.n }); } });
    db.buyers.push({ id, name, phone: 'Sample ' + (i + 1), pid, unit, type, price, start: iso(start), plan });
  });
  db.receipts.sort((a, b) => a.date < b.date ? -1 : 1).forEach((r, i) => r.no = i + 1); db.seq = db.receipts.length;
  const H = [['Office rent', 65000], ['Utilities', 18500], ['Marketing', 42000], ['Salaries', 268000], ['Permits and fees', 35000]]; let v = 0;
  for (let m = 5; m >= 0; m--) H.forEach(([head, a], i) => { const d = addM(new Date(now.getFullYear(), now.getMonth(), 3 + i * 4), -m); if (d <= now) db.vouchers.push({ no: ++v, date: iso(d), type: 'Payment', head, party: head === 'Salaries' ? 'All staff' : '', amt: roundK(a * (head === 'Salaries' ? 1 : .85 + rnd() * .3)) }); });
  db.suppliers = [['Rod and cement supplier', 'Materials', 5400000, 4150000], ['Brick and sand supplier', 'Materials', 2100000, 1850000], ['Civil contractor', 'Contractors', 6200000, 5300000], ['Lift supplier', 'Materials', 3600000, 1200000], ['Electrical contractor', 'Contractors', 1450000, 900000]].map(([name, kind, bill, paid], i) => ({ id: 'S' + (i + 1), name, kind, bill, paid }));
  const mk = iso(now).slice(0, 7), paidNow = db.vouchers.some(x => x.head === 'Salaries' && x.date.startsWith(mk));
  db.staff = [['Site engineer', 58000], ['Accounts officer', 45000], ['Sales executive', 35000], ['Sales executive', 35000], ['Site supervisor', 40000], ['Office assistant', 25000], ['Customer care', 30000]].map(([role, pay], i) => ({ id: i + 1, role, pay, paid: paidNow ? mk : '' }));
  db.leads = [['Sample visitor 1', 'Bismillah Rose Tower', 'Land share', 'New', 0], ['Sample visitor 2', 'Momela Tower', 'Flat', 'Called', 1], ['Sample visitor 3', 'Bismillah Apon Tower', 'Land share', 'Visit booked', 3], ['Sample visitor 4', 'Not sure yet', 'Develop my land', 'New', 4], ['Sample visitor 5', 'Momela Tower', 'Flat', 'Won', 12]].map(([name, project, want, st, ago], i) => ({ id: i + 1, name, phone: 'Sample', project, want, st, at: iso(new Date(now.getTime() - ago * 864e5)), date: '', time: '', msg: '' }));
  return db;
}
export function load() { if (mem) return mem; try { mem = JSON.parse(localStorage.getItem(KEY)); } catch { } if (!mem || !mem.units) { mem = seed(); save(); } return mem; }
export function save() { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch { } }
export function reset() { mem = seed(); save(); return mem; }
export const getUnits = id => load().units[id];
export function addLead(l) { const db = load(); db.leads.unshift({ ...l, id: Math.max(0, ...db.leads.map(x => x.id)) + 1, st: 'New', at: iso(new Date()), web: 1 }); save(); }
export const paidOf = b => b.plan.reduce((s, x) => s + x.paid, 0);
export const dueOf = (b, t = iso(new Date())) => b.plan.filter(x => x.due <= t).reduce((s, x) => s + x.amt - x.paid, 0);
export const nextOf = b => b.plan.find(x => x.paid < x.amt);
/* put money against the oldest open instalments first; returns the receipt */
export function pay(b, amt, via) { const db = load(); let left = amt, first = null; for (const x of b.plan) { if (left <= 0) break; const n = Math.min(left, x.amt - x.paid); if (n > 0) { first ??= x; x.paid += n; left -= n; } } const r = { no: ++db.seq, date: iso(new Date()), buyer: b.id, amt: amt - left, via, k: first?.k, n: first?.n }; db.receipts.push(r); save(); return r; }
export function books() {
  const db = load(), sum = (a, f) => a.reduce((s, x) => s + f(x), 0), sales = sum(db.buyers, b => b.price), got = sum(db.receipts, r => r.amt), ex = {}; let inc = 0, out = 0;
  db.vouchers.forEach(v => { if (v.type === 'Payment') { ex[v.head] = (ex[v.head] || 0) + v.amt; out += v.amt; } else inc += v.amt; }); db.suppliers.forEach(s => ex[s.kind] = (ex[s.kind] || 0) + s.bill);
  const billed = sum(db.suppliers, s => s.bill), sp = sum(db.suppliers, s => s.paid), cost = sum(Object.values(ex), v => v);
  return { sales, got, inc, ex, cost, cash: db.capital + got + inc - out - sp, recv: sales - got, payable: billed - sp, capital: db.capital, profit: sales + inc - cost };
}
