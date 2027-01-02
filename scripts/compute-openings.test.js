// Tests for compute-openings.js. Run: npm test
'use strict';

const assert = require('assert');
const { computeOpenings } = require('./compute-openings');

const NOW = '2026-11-15T20:00'; // Sunday evening, so Mon Nov 16 is fully in the future
const free = (h = '08:00-17:00') => ({ hours: h, busy: [] });
const off = () => ({ hours: '', busy: [] });
const day = (date, staff) => ({ date, staff: { Rachel: off(), Xavier: off(), Sammy: off(), Brittney: off(), ...staff }, problems: [] });
const run = (days, now = NOW) => computeOpenings(days, now).slots;
const has = (slots, date, time, service) => slots.some((s) => s.date === date && s.time === time && s.service === service);
const times = (slots, service) => slots.filter((s) => s.service === service).map((s) => s.time);

let n = 0;
const test = (name, fn) => { fn(); n++; console.log(`ok ${n} - ${name}`); };

test('a service must fit inside working hours', () => {
  const s = run([day('Nov 16', { Rachel: free('08:00-10:00') })]);
  assert.deepStrictEqual(times(s, 'Body Comp FIT'), ['08:00', '08:30', '09:00']);
});

test('bookings and personal events block the staff member', () => {
  const s = run([day('Nov 16', { Rachel: { hours: '08:00-11:00', busy: ['09:00-10:00 (personal)'] } })]);
  assert.deepStrictEqual(times(s, 'Body Comp FIT'), ['08:00', '10:00']);
});

test('Rachel never gets aerobic tests on her own', () => {
  const s = run([day('Nov 16', { Rachel: free() })]);
  assert.strictEqual(times(s, 'Aerobic FIT').length, 0);
  assert.strictEqual(times(s, 'Lactate FIT').length, 0);
});

test('one metabolic cart: a cart booking blocks other cart services', () => {
  const s = run([day('Nov 16', {
    Xavier: { hours: '08:00-17:00', busy: ['09:00-10:30 Longhorn Aerobic FIT'] },
    Sammy: free(),
  })]);
  assert.ok(!has(s, '2026-11-16', '09:00', 'Lactate FIT'), 'Sammy is free but the cart is not');
  assert.ok(has(s, '2026-11-16', '10:30', 'Lactate FIT'));
});

test('at most two DXA at once', () => {
  const two = run([day('Nov 16', {
    Rachel: { hours: '08:00-17:00', busy: ['09:00-10:00 Longhorn Body Comp FIT'] },
    Xavier: { hours: '08:00-17:00', busy: ['09:00-10:00 GetFIT Post DXA'] },
    Sammy: free(),
  })]);
  assert.ok(!has(two, '2026-11-16', '09:00', 'Body Comp FIT'), 'third DXA not allowed');
  const one = run([day('Nov 16', {
    Rachel: { hours: '08:00-17:00', busy: ['09:00-10:00 Longhorn Body Comp FIT'] },
    Sammy: free(),
  })]);
  assert.ok(has(one, '2026-11-16', '09:00', 'Body Comp FIT'), 'second DXA allowed');
});

test('services that use no machine (Muscle FIT, Zoom check-ins) do not block equipment', () => {
  const s = run([day('Nov 16', {
    Rachel: { hours: '08:00-17:00', busy: ['09:00-09:30 Longhorn Health Coach Check In'] },
    Xavier: free(),
  })]);
  assert.ok(has(s, '2026-11-16', '09:00', 'Lactate FIT'));
});

test('unknown service names block both machines and are reported', () => {
  const r = computeOpenings([day('Nov 16', {
    Rachel: { hours: '08:00-17:00', busy: ['09:00-10:00 Longhorn Mystery Test'] },
    Xavier: free(),
  })], NOW);
  assert.ok(!has(r.slots, '2026-11-16', '09:00', 'Lactate FIT'));
  assert.deepStrictEqual(r.unknown, ['mystery test']);
});

test('RMR: Rachel only, 7:30-9:00 starts', () => {
  const s = run([day('Nov 16', { Rachel: free('07:00-17:00'), Xavier: free('07:00-17:00') })]);
  assert.deepStrictEqual(times(s, 'RMR'), ['07:30', '08:00', '08:30', '09:00']);
});

test('Body Comp + aerobic: Rachel DXA then Xavier/Sammy split is allowed', () => {
  // Xavier busy until 09:30, so he can't do the whole 09:00 block, but can take over at 09:30.
  const s = run([day('Nov 16', {
    Rachel: free(),
    Xavier: { hours: '08:00-17:00', busy: ['08:00-09:30 (personal)'] },
  })]);
  assert.ok(has(s, '2026-11-16', '09:00', 'Body Comp + Lactate FIT'));
  assert.ok(!has(s, '2026-11-16', '08:30', 'Body Comp + Lactate FIT'), 'Xavier not free from 09:00');
});

test('Bone Density FIT is never listed', () => {
  const s = run([day('Nov 16', { Rachel: free() })]);
  assert.strictEqual(times(s, 'Bone Density FIT').length, 0);
});

test('weekends are skipped', () => {
  const s = run([day('Nov 21', { Rachel: free() })], '2026-11-16T07:00');
  assert.strictEqual(s.length, 0);
});

test('times already past today are skipped', () => {
  const s = run([day('Nov 16', { Rachel: free() })], '2026-11-16T10:15');
  assert.strictEqual(times(s, 'Body Comp FIT')[0], '10:30');
});

test('days with reading problems are skipped', () => {
  const d = day('Nov 16', { Rachel: free() });
  d.problems = ['no shaded hours on the page'];
  assert.strictEqual(run([d]).length, 0);
});

test('a day missing any of the four staff is skipped', () => {
  const d = day('Nov 16', { Rachel: free() });
  delete d.staff.Sammy;
  assert.strictEqual(run([d]).length, 0);
  const e = day('Nov 16', { Rachel: free() });
  delete e.staff.Brittney;
  assert.strictEqual(run([e]).length, 0);
});

test('January read in December gets next year', () => {
  const s = run([day('Jan 4', { Rachel: free() })], '2026-12-30T12:00');
  assert.ok(s.length > 0 && s[0].date === '2027-01-04');
});

test('closed dates are skipped', () => {
  assert.strictEqual(run([day('Jan 1', { Rachel: free() })], '2026-12-30T12:00').length, 0);
  assert.strictEqual(run([day('Dec 25', { Brittney: free('06:00-10:00') })], '2026-12-01T12:00').length, 0);
});

test('Brittney: Body Comp FIT only, Fridays 7:15-10:00 only', () => {
  const fri = run([day('Nov 20', { Brittney: free('06:00-17:00') })]);
  assert.deepStrictEqual(fri.map((s) => `${s.time} ${s.service}`), [
    '07:30 Body Comp FIT', '07:30 Body Comp FIT (2 people)', '08:00 Body Comp FIT', '08:00 Body Comp FIT (2 people)',
    '08:30 Body Comp FIT', '08:30 Body Comp FIT (2 people)', '09:00 Body Comp FIT']);
  for (const d of ['Nov 16', 'Nov 17', 'Nov 18', 'Nov 19']) {
    assert.strictEqual(run([day(d, { Brittney: free('06:00-17:00') })]).length, 0);
  }
});

test('Brittney: Full Slate hours, bookings and the DXA limit still apply', () => {
  const s = run([day('Nov 20', { Brittney: { hours: '08:00-10:00', busy: ['09:00-10:00 (personal)'] } })]);
  assert.deepStrictEqual(times(s, 'Body Comp FIT'), ['08:00']);
  assert.strictEqual(run([day('Nov 20', { Brittney: off() })]).length, 0);
  const dxa = (h) => ({ hours: '', busy: [`${h} Longhorn Body Comp FIT`] });
  const full = run([day('Nov 20', { Rachel: dxa('07:30-08:30'), Xavier: dxa('07:30-08:30'), Brittney: free('06:00-10:00') })]);
  assert.deepStrictEqual(times(full, 'Body Comp FIT'), ['08:30', '09:00']);
  const own = run([day('Nov 20', {
    Rachel: free(), Xavier: dxa('08:00-09:00'),
    Brittney: { hours: '06:00-10:00', busy: ['08:00-09:00 Longhorn Body Comp FIT'] },
  })]);
  assert.ok(!has(own, '2026-11-20', '08:00', 'Body Comp FIT'), "Brittney's booking counts toward the DXA limit");
});

test('Brittney never counts for split combinations', () => {
  const s = run([day('Nov 20', { Brittney: free('06:00-10:00'), Xavier: { hours: '08:00-17:00', busy: ['08:00-08:30 (personal)'] } })]);
  assert.ok(!has(s, '2026-11-20', '08:00', 'Body Comp + Aerobic FIT'));
});

test('Body Comp FIT (2 people): 90 minutes, one DXA slot, any of the four staff', () => {
  const s = run([day('Nov 16', { Rachel: free('08:00-10:00') })]);
  assert.deepStrictEqual(times(s, 'Body Comp FIT (2 people)'), ['08:00', '08:30']);
  const busy = run([day('Nov 16', { Rachel: { hours: '08:00-12:00', busy: ['09:00-09:30 (personal)'] } })]);
  assert.deepStrictEqual(times(busy, 'Body Comp FIT (2 people)'), ['09:30', '10:00', '10:30']);
  const fri = run([day('Nov 20', { Brittney: free('06:00-17:00') })]);
  assert.deepStrictEqual(times(fri, 'Body Comp FIT (2 people)'), ['07:30', '08:00', '08:30']);
});

test('Body Comp FIT (2 people) counts once toward the two-DXA limit', () => {
  const two = (h) => ({ hours: h, busy: [] });
  const s = run([day('Nov 16', { Rachel: two('08:00-09:30'), Xavier: { hours: '08:00-09:30', busy: ['08:00-09:30 Longhorn Body Comp FIT'] } })]);
  assert.ok(has(s, '2026-11-16', '08:00', 'Body Comp FIT (2 people)'), 'one other DXA running: a second is fine');
  const s2 = run([day('Nov 16', { Rachel: two('08:00-09:30'), Xavier: { hours: '08:00-09:30', busy: ['08:00-09:30 Longhorn Body Comp FIT'] }, Sammy: { hours: '08:00-09:30', busy: ['08:30-09:30 Longhorn Body Comp FIT'] } })]);
  assert.ok(!has(s2, '2026-11-16', '08:00', 'Body Comp FIT (2 people)'), 'two already overlap at 8:30');
});

test('the window is 42 days', () => {
  assert.ok(run([day('Jan 8', { Rachel: free() })], '2026-11-30T12:00').length > 0);
  assert.ok(run([day('Jan 11', { Rachel: free() })], '2026-11-30T12:00').length > 0);
  assert.strictEqual(run([day('Jan 12', { Rachel: free() })], '2026-11-30T12:00').length, 0);
});

console.log(`# ${n} tests passed`);
