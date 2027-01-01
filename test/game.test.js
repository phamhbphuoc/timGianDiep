// Checks the word pairs in index.html, then plays whole games in a headless page (jsdom).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { JSDOM, VirtualConsole } from 'jsdom';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const levels = [...html.matchAll(/\{id:'(\w+)'[^`]*?p:`([^`]*)`\}/g)].map(([, id, text]) => ({
  id,
  lines: text.trim().split('\n'),
}));

test('the four levels are found', () => {
  assert.deepEqual(levels.map((l) => l.id), ['kid', 'easy', 'mid', 'hard']);
});

for (const { id, lines } of levels) {
  test(`word pairs of "${id}": four fields, no word twice`, () => {
    const seen = new Map();
    for (const line of lines) {
      const fields = line.split('|');
      assert.equal(fields.length, 4, `needs 4 fields: ${line}`);
      const [a, ea, b, eb] = fields;
      for (const f of fields) assert.ok(f && f === f.trim(), `empty field or extra space: ${line}`);
      for (const e of [ea, eb]) assert.match(e, /^[\p{Extended_Pictographic}\p{Emoji_Component}]+$/u, `not an emoji: ${line}`);
      assert.notEqual(ea, eb, `same picture twice: ${line}`);
      for (const w of [a, b]) {
        const key = w.normalize('NFC').toLowerCase();
        assert.ok(!seen.has(key), `"${w}" is in two places: ${seen.get(key)} / ${line}`);
        seen.set(key, line);
      }
    }
  });
}

test('one file: nothing from outside except Google Fonts', () => {
  const hosts = new Set([...html.matchAll(/https?:\/\/([^/"'\s)]+)/g)].map((m) => m[1]));
  assert.deepEqual([...hosts].sort(), ['fonts.googleapis.com', 'fonts.gstatic.com'].filter((h) => hosts.has(h)));
  assert.doesNotMatch(html, /<script[^>]+src=|claude:search/);
});

function open(settings) {
  const errors = [];
  const virtualConsole = new VirtualConsole();
  // jsdom has no canvas; the game then keeps every pair, which is what we want here.
  virtualConsole.on('jsdomError', (e) => { if (!/not implemented/i.test(e.message)) errors.push(e); });
  const dom = new JSDOM(html, {
    runScripts: 'dangerously',
    url: 'https://example.test/',
    virtualConsole,
    beforeParse(w) { w.localStorage.setItem('gd_set', JSON.stringify(settings)); },
  });
  const $ = (sel) => dom.window.document.querySelector(sel);
  const click = (sel) => { assert.ok($(sel), `no ${sel} on screen`); $(sel).click(); };
  return { dom, $, click, errors };
}

// Pass the phone around. Returns each player's word and who the spies are.
function deal({ $, click }, { n, spies, tell, level }) {
  const words = [];
  const told = new Set();
  for (let i = 0; i < n; i++) {
    click('#see');
    words.push($('.word').textContent);
    if ($('.spytag')) told.add(i);
    click('#hide');
  }
  const kinds = [...new Set(words)];
  assert.equal(kinds.length, 2, 'two different words are dealt');
  const holders = kinds.map((w) => words.flatMap((x, i) => (x === w ? [i] : [])));
  const spy = holders.find((h) => h.length === spies);
  assert.ok(spy, `${spies} players hold the spy word`);
  assert.deepEqual([...told], tell ? spy : [], 'only spies are told, and only when asked');
  const pair = levels.find((l) => l.id === level).lines.find((l) => {
    const [a, , b] = l.split('|');
    return kinds.includes(a) && kinds.includes(b);
  });
  assert.ok(pair, 'both words come from one pair of the level');
  return { spy: new Set(spy), pair };
}

// Everyone speaks, then the group votes `target` out.
function round({ $, click }, target) {
  while ($('#next')) click('#next');
  click('#vote');
  click(`[data-p="${target}"]`);
  click('#ok');
  const over = $('#go').textContent === 'Xem kết quả';
  click('#go');
  return over;
}

const games = [
  { level: 'kid', n: 4, spies: 1, tell: false },
  { level: 'easy', n: 6, spies: 2, tell: true },
  { level: 'mid', n: 10, spies: 3, tell: false },
  { level: 'hard', n: 3, spies: 1, tell: true },
];

for (const g of games) {
  test(`plays "${g.level}" with ${g.n} players and ${g.spies} spies, both endings`, (t) => {
    const names = Array.from({ length: g.n }, (_, i) => `P${i + 1}`);
    const page = open({ ...g, names, mins: 2 });
    t.after(() => page.dom.window.close());
    page.click('#go');

    // The group finds every spy: the civilians win.
    const first = deal(page, g);
    const spies = [...first.spy];
    spies.forEach((s, k) => assert.equal(round(page, s), k === spies.length - 1));
    assert.equal(page.$('.banner').textContent, 'Dân thường thắng!');
    assert.deepEqual(
      [...page.dom.window.document.querySelectorAll('.who span')].map((x) => x.textContent),
      spies.map((i) => names[i]),
    );

    // Same players again, a new pair; the group only votes out civilians: the spies win.
    page.click('#again');
    const second = deal(page, g);
    assert.notEqual(second.pair, first.pair, 'a pair does not come back at once');
    const civilians = names.map((_, i) => i).filter((i) => !second.spy.has(i));
    const needed = civilians.length - g.spies;
    for (let k = 0; k < needed; k++) assert.equal(round(page, civilians[k]), k === needed - 1);
    assert.equal(page.$('.banner').textContent, 'Gián điệp thắng!');
    assert.deepEqual(page.errors, []);
  });
}

test('two players with the same name cannot start', (t) => {
  const page = open({ n: 3, names: ['An', 'an', 'Bo'], level: 'easy', spies: 1, tell: false, mins: 2 });
  t.after(() => page.dom.window.close());
  page.click('#go');
  assert.match(page.$('#err').textContent, /trùng tên/);
  assert.equal(page.$('#see'), null);
});
