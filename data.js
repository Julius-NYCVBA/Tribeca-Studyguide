/* Tribeca Team 1 and Team 2, from the NYC VBA 13 Tribeca rotation packets (6-2, no libero).
   Shared by the player page (index.html) and the coach page (coach.html). */
(function () {
  'use strict';
  const TEAMS = {
    T1: {
      name: 'Team 1',
      r1: { 4: 'Elizabeth', 3: 'Arden', 2: 'Kate', 5: 'Kaiya', 6: 'Carolina', 1: 'Isla' },
      role: { Isla: 'S', Elizabeth: 'S', Arden: 'MB', Carolina: 'MB', Kate: 'OH', Kaiya: 'OH', Josie: 'OH', Test: 'S' },
      num: { Isla: 19, Kate: 9, Arden: 12, Elizabeth: 31, Kaiya: 16, Carolina: 13 },
      bench: ['Josie', 'Test'], /* not in the packet lineup: they study from a teammate's spot */
      test: ['Test'] /* coach's test player: every day open, results still go to the coach page */
    },
    T2: {
      name: 'Team 2',
      r1: { 4: 'Olivia', 3: 'Sophia', 2: 'Sofiya', 5: 'Jacqueline', 6: 'Frankie', 1: 'Livia' },
      role: { Livia: 'S', Olivia: 'S', Sophia: 'MB', Frankie: 'MB', Sofiya: 'OH', Jacqueline: 'OH' },
      num: { Livia: 8, Sofiya: 27, Sophia: 7, Olivia: 11, Jacqueline: 17, Frankie: 10 }
    }
  };
  const ROLE = { S: 'Setter', MB: 'Middle', OH: 'Outside' };
  const ROLE_LONG = { S: 'setter', MB: 'middle', OH: 'outside' };
  const JOB = {
    S: 'In the back row you set (S). In the front row you hit on the right (OPP).',
    MB: 'In the front row you play at the net in the middle (MB). In the back row you pass, because we have no libero.',
    OH: 'You pass in every rotation, front row and back row.'
  };
  const FORM = { 1: 'One & Switch', 2: 'Double Triangle', 3: 'Street Corner' };
  /* Serve receive spots by zone, in meters: x from our left sideline (0 to 9), y back from the net (0 to 9).
     Read off the packet's lock-in map. pat(r): rotations 1 and 4 use 1, 2 and 5 use 2, 3 and 6 use 3. */
  const RECV = {
    1: { 4: [0.7, 2.3], 3: [2.1, 1.3], 2: [7.1, 6.3], 5: [1.8, 6.5], 6: [4.5, 6.5], 1: [8.1, 7.3] },
    2: { 4: [1.8, 6.2], 3: [7.6, 0.8], 2: [8.5, 3.0], 5: [4.5, 6.7], 6: [5.8, 1.9], 1: [7.2, 6.6] },
    3: { 4: [0.9, 0.9], 3: [1.8, 6.0], 2: [8.2, 3.3], 5: [3.8, 2.1], 6: [4.5, 6.5], 1: [7.2, 6.4] }
  };
  /* When we serve: everyone in their zone, the zone 1 player serves from behind the end line. */
  const BASE = { 4: [1.5, 1.6], 3: [4.5, 1.6], 2: [7.5, 1.6], 5: [1.5, 6.2], 6: [4.5, 6.2], 1: [7.5, 9.75] };
  const ZONE_BOX = { 4: [0, 3, 0, 3], 3: [3, 6, 0, 3], 2: [6, 9, 0, 3], 5: [0, 3, 3, 9], 6: [3, 6, 3, 9], 1: [6, 9, 3, 9] };
  const FRONT = [2, 3, 4];
  const pat = r => ((r - 1) % 3) + 1;
  const players = t => Object.values(t.r1);
  const z1Of = (t, p) => +Object.keys(t.r1).find(z => t.r1[z] === p);
  const zoneOf = (t, p, r) => ((z1Of(t, p) - 1 - (r - 1)) % 6 + 6) % 6 + 1;
  function lineup(t, r) { const o = {}; for (const p of players(t)) o[zoneOf(t, p, r)] = p; return o; }
  const isFront = (t, p, r) => FRONT.includes(zoneOf(t, p, r));
  function label(t, p, r) { const ro = t.role[p]; return ro === 'S' ? (isFront(t, p, r) ? 'OPP' : 'S') : ro; }
  const serveOrder = t => [1, 2, 3, 4, 5, 6].map(r => lineup(t, r)[1]);
  const setterIn = (t, r) => players(t).find(p => t.role[p] === 'S' && !isFront(t, p, r));
  const passers = (t, r) => players(t).filter(p => t.role[p] === 'OH' || (t.role[p] === 'MB' && !isFront(t, p, r)));
  /* name -> [x, y] for one moment: 'serve' (we serve) or 'recv' (they serve) */
  function spots(t, r, m) {
    const L = lineup(t, r), src = m === 'recv' ? RECV[pat(r)] : BASE, o = {};
    for (const z in L) o[L[z]] = src[z].slice();
    return o;
  }
  /* Overlap check on a zone -> [x, y] map. Returns the broken pairs. */
  const PAIRS = [[4, 5, 'fb'], [3, 6, 'fb'], [2, 1, 'fb'], [4, 3, 'lr'], [3, 2, 'lr'], [5, 6, 'lr'], [6, 1, 'lr']];
  function overlaps(byZone, m) {
    const bad = [];
    for (const [a, b, k] of PAIRS) {
      if (m === 'serve' && (a === 1 || b === 1)) continue; /* the server is free once she serves */
      const A = byZone[a], B = byZone[b];
      if (k === 'fb' ? !(A[1] < B[1]) : !(A[0] < B[0])) bad.push([a, b, k]);
    }
    return bad;
  }
  /* Same team seen with player `me` playing role `role`: she swaps lineup spots with the
     first teammate in serving order who plays that role. A player from the bench takes that spot. */
  const roster = t => serveOrder(t).concat(t.bench || []);
  function view(t, me, role) {
    const bench = !players(t).includes(me);
    role = role || t.role[me];
    if (!bench && t.role[me] === role) return { t, swap: null, bench };
    const other = serveOrder(t).find(p => t.role[p] === role && p !== me);
    const r1 = {}, ro = Object.assign({}, t.role);
    for (const z in t.r1) r1[z] = t.r1[z] === me ? other : t.r1[z] === other ? me : t.r1[z];
    ro[me] = role; ro[other] = t.role[me];
    return { t: { name: t.name, r1, role: ro, num: t.num, bench: t.bench }, swap: other, bench };
  }
  /* The extra role each player starts with: picked at random once, the same on every device. */
  function extraFor(team, p) {
    const own = TEAMS[team].role[p], left = ['S', 'MB', 'OH'].filter(x => x !== own);
    let h = 7; for (const c of team + p) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    return left[h % 2];
  }
  window.TRB = { TEAMS, ROLE, ROLE_LONG, JOB, FORM, RECV, BASE, ZONE_BOX, FRONT, pat, players, zoneOf, lineup, isFront,
    label, serveOrder, roster, setterIn, passers, spots, overlaps, view, extraFor };
})();
