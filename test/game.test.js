'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { Core } = require('../public/game/game');

function fixture({ offset = 0, grace = 250 } = {}) {
  let now = 0;
  const core = new Core({ now: () => now, lateArrivalGraceMs: grace });
  core.loadChart({ chartId: 'test', audio: 'test.mp3', durationMs: 3000, difficulty: 'normal',
    obstacles: [{ id: 'one', hitTimeMs: 1000, type: 'ground' }] });
  core.setCalibration(offset);
  core.start('run');
  return {
    core, at(time) { now = time; },
    action(time, sequence = 1) {
      return core.receiveAction({ sessionId: 'run', sequence, action: 'swing_up',
        source: 'phone', sensorTimeMs: time, receivedAtMs: time });
    }
  };
}

test('timestamped action arriving after normal deadline still matches within bounded grace', () => {
  const f = fixture();
  f.at(1200);
  f.core.tick();
  assert.equal(f.core.phase, 'playing');
  assert.equal(f.action(1000).matched, 'one');
  assert.equal(f.core.passed, 1);
  assert.equal(f.action(1000).reason, 'duplicate_or_out_of_order');
});

test('grace does not widen player timing or resurrect an expired obstacle', () => {
  const f = fixture();
  f.at(1300);
  assert.equal(f.action(1200).matched, null);
  f.at(1401);
  const result = f.action(1000, 2);
  assert.equal(result.accepted, true);
  assert.equal(result.matched, null);
  assert.equal(f.core.phase, 'playing');
  assert.equal(f.core.getState().lives, 2);
  assert.equal(f.core.passed, 0);
});

test('fixed offset is applied once and round cannot change its offset', () => {
  for (const offset of [-100, 100, 400]) {
    const f = fixture({ offset });
    f.at(1000 + offset + 180);
    const result = f.action(1000 + offset);
    assert.equal(result.matched, 'one');
    assert.equal(result.errorMs, 0);
    assert.throws(() => f.core.setCalibration(0));
  }
});

test('one or two misses reduce lives and keep music playing', () => {
  let now = 0;
  const core = new Core({ now: () => now, lateArrivalGraceMs: 0 });
  core.loadChart({ chartId: 'health', audio: 'test.mp3', durationMs: 2000, difficulty: 'normal',
    obstacles: [{ id: 'one', hitTimeMs: 100, type: 'ground' }, { id: 'two', hitTimeMs: 400, type: 'overhead' }] });
  core.start('run');
  now = 251; core.tick();
  assert.equal(core.phase, 'playing');
  assert.equal(core.getState().lives, 2);
  assert.equal(core.getState().missedCount, 1);
  assert.equal(core.getState().lastHitAtMs, 251);
  now = 551; core.tick();
  assert.equal(core.phase, 'playing');
  assert.equal(core.getState().lives, 1);
  assert.equal(core.getState().missedCount, 2);
});

test('a wrong-direction strike collides once and damages without stopping audio', () => {
  const f = fixture();
  f.at(1000);
  const result = f.core.receiveAction({ sessionId: 'run', sequence: 1, action: 'swing_down',
    source: 'phone', sensorTimeMs: 1000, receivedAtMs: 1000 });
  assert.equal(result.reason, 'collision');
  assert.equal(f.core.phase, 'playing');
  assert.equal(f.core.getState().lives, 2);
  assert.equal(f.core.getState().missedCount, 1);
  f.at(1500); f.core.tick();
  assert.equal(f.core.getState().lives, 2);
});

test('third miss ends the round; ready resets health', () => {
  let now = 0;
  const core = new Core({ now: () => now, lateArrivalGraceMs: 0 });
  core.loadChart({ chartId: 'health', audio: 'test.mp3', durationMs: 2000, difficulty: 'normal',
    obstacles: [100, 400, 700].map((hitTimeMs, i) => ({ id: String(i), hitTimeMs, type: 'ground' })) });
  core.start('run');
  for (const time of [251, 551, 851]) { now = time; core.tick(); }
  assert.equal(core.phase, 'ended');
  assert.equal(core.ending.kind, 'dead');
  assert.equal(core.getState().lives, 0);
  assert.equal(core.getState().missedCount, 3);
  core.ready();
  assert.equal(core.getState().lives, 3);
  assert.equal(core.getState().missedCount, 0);
  assert.equal(core.getState().lastHitAtMs, null);
});

test('paused and interrupted rounds reject input', () => {
  const f = fixture();
  f.at(100);
  f.core.pause();
  assert.equal(f.action(100).reason, 'not_playing');
  f.core.resume();
  f.at(1500);
  f.core.tick();
  assert.equal(f.core.phase, 'playing');
  f.core.start('run');
  f.core.interrupt('lost');
  assert.equal(f.core.ending.validScore, false);
});
