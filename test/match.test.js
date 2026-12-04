'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { Match, chartFor } = require('../public/game/match');
const { Core, validateChart } = require('../public/game/game');
const { SONGS } = require('../public/game/songs-catalog');
const base = require('../public/game/funny-pigs-nomal.json');
function result(passed, survivedMs, kind = 'dead') {
  return { phase: 'ended', passedCount: passed, musicTimeMs: survivedMs,
    durationMs: 30004, obstacles: base.obstacles, offsetMs: 100, lives: 1, maxLives: 3, missedCount: 2,
    ending: { kind, validScore: kind !== 'interrupted' } };
}
test('the song catalog contains nine independent valid difficulty charts', () => {
  assert.equal(SONGS.length, 3);
  for (const song of SONGS) {
    for (const difficulty of ['easy', 'normal', 'hard']) {
      const chart = validateChart(chartFor(song, difficulty));
      assert.equal(chart.difficulty, difficulty);
      assert.equal(chart.judgementWindowMs, MihayouMatchWindow[difficulty]);
      assert.ok(chart.obstacles.length > 0);
      assert.ok(!Object.hasOwn(chart, 'simple'));
      assert.ok(chart.obstacles.slice(1).every((o, i) => o.hitTimeMs > chart.obstacles[i].hitTimeMs));
      if (difficulty === 'hard')
        assert.ok(chart.obstacles.slice(1).every((o, i) => o.hitTimeMs - chart.obstacles[i].hitTimeMs >= 450));
    }
  }
});
const MihayouMatchWindow = { easy: 220, normal: 150, hard: 100 };
test('catalog charts are deep-copied without deriving their obstacle lists', () => {
  const source = SONGS[1].charts.hard;
  const chart = chartFor(SONGS[1], 'hard');
  assert.deepEqual(chart.obstacles, source.obstacles);
  assert.notEqual(chart.obstacles, source.obstacles);
  chart.obstacles[0].status = 'passed';
  assert.equal(source.obstacles[0].status, undefined);
});
test('match records health and uses full duration for clears or actual time for deaths', () => {
  const dead = new Match();
  dead.record({ phase: 'ended', passedCount: 4, durationMs: 3000, musicTimeMs: 1825,
    offsetMs: 0, lives: 0, maxLives: 3, missedCount: 3,
    obstacles: [{ id: 'x', status: 'missed' }], ending: { kind: 'dead', validScore: true } });
  assert.deepEqual(
    { lives: dead.results[0].lives, maxLives: dead.results[0].maxLives, missed: dead.results[0].missed, survivedMs: dead.results[0].survivedMs },
    { lives: 0, maxLives: 3, missed: 3, survivedMs: 1825 }
  );
  const clear = new Match();
  clear.record({ phase: 'ended', passedCount: 7, durationMs: 3000, musicTimeMs: 2980,
    offsetMs: 0, lives: 2, maxLives: 3, missedCount: 1,
    obstacles: [], ending: { kind: 'clear', validScore: true } });
  assert.equal(clear.results[0].survivedMs, 3000);
  assert.equal(clear.results[0].lives, 2);
});
test('difficulty keeps original beat positions and types; easy leaves room for return motions', () => {
  const original = JSON.stringify(base);
  const easy = chartFor(base, 'easy'), normal = chartFor(base, 'normal'), hard = chartFor(base, 'hard');
  assert.ok(easy.obstacles.length < normal.obstacles.length);
  assert.deepEqual(normal.obstacles, base.obstacles);
  assert.deepEqual(hard.obstacles, base.obstacles);
  for (const o of easy.obstacles) assert.deepEqual(o, base.obstacles.find(b => b.id === o.id));
  assert.ok(easy.obstacles.slice(1).every((o, i) => o.hitTimeMs - easy.obstacles[i].hitTimeMs >= 2300));
  assert.equal(JSON.stringify(base), original);
  for (const [difficulty, expected] of [['easy', true], ['normal', true], ['hard', false]]) {
    let now = 0;
    const core = new Core({ now: () => now });
    core.loadChart(chartFor(base, difficulty)); core.start('one');
    now = base.obstacles[0].hitTimeMs + 140;
    const action = core.receiveAction({ sessionId: 'one', sequence: 1, action: 'swing_down', receivedAtMs: now, source: 'keyboard' });
    assert.equal(!!action.matched, expected, difficulty);
  }
});
test('two-player match advances only for valid scores, compares passes then survival, and ties clears', () => {
  const match = new Match({ mode: 'versus', names: ['李明聿', '队友'] });
  assert.equal(match.record(result(3, 6000, 'interrupted')), false);
  assert.equal(match.currentName, '李明聿');
  match.record(result(3, 6000));
  assert.equal(match.currentName, '队友');
  assert.equal(match.complete, false);
  match.record(result(4, 7000));
  assert.equal(match.verdict(), '队友 获胜');
  assert.equal(match.record(result(17, 30004, 'clear')), false);
  const tie = new Match({ mode: 'versus' });
  tie.record({ ...result(17, 30004, 'clear'), lives: 2 }); tie.record({ ...result(17, 30005, 'clear'), lives: 2 });
  assert.equal(tie.verdict(), '平局 · 两人均通关');
  const healthTieBreak = new Match({ mode: 'versus' });
  healthTieBreak.record({ ...result(17, 30004, 'clear'), lives: 1 });
  healthTieBreak.record({ ...result(17, 30004, 'clear'), lives: 2 });
  assert.equal(healthTieBreak.verdict(), '玩家 2 获胜');
  const survival = new Match({ mode: 'versus' });
  survival.record(result(3, 6000)); survival.record(result(3, 6200));
  assert.equal(survival.verdict(), '玩家 2 获胜');
  const frameTie = new Match({ mode: 'versus' });
  for (const observed of [1300, 1316]) {
    const state = result(0, observed);
    state.obstacles = [{ id: 'one', hitTimeMs: 852, status: 'missed' }];
    frameTie.record(state);
  }
  assert.equal(frameTie.verdict(), '玩家 2 获胜', 'survival time is measured at the actual miss tick');
});
test('a new phone detection session can restart its sequence during the same round', () => {
  let now = 0;
  const core = new Core({ now: () => now });
  core.loadChart(base); core.start('run');
  const action = (phoneSessionId, sequence) => core.receiveAction({
    sessionId: 'run', phoneSessionId, sequence, action: 'swing_down', receivedAtMs: now, sensorTimeMs: now, source: 'phone'
  });
  now = 100; assert.equal(action('first', 50).accepted, true);
  now = 200; assert.equal(action('second', 1).accepted, true);
  assert.equal(action('second', 1).reason, 'duplicate_or_out_of_order');
});
