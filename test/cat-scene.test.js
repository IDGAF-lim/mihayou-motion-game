'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { Scene, obstacleX, planTraversal, traversalPose, friendCatFrameIndex } = require('../public/game/cat-scene');
const { Core } = require('../public/game/game');

test('the timing line stays ahead of the cat as the jump rises, clears the obstacle, and lands', () => {
  const obstacle = { hitTimeMs: 1000, passedAtMs: 960, type: 'ground' };
  const speed = .24, offset = 50;
  const motion = planTraversal(obstacle, speed, offset);
  assert.equal(obstacleX(obstacle, 1050, speed, offset), 310);
  assert.equal(obstacleX(obstacle, motion.crossing, speed, offset), 190);
  assert.equal(traversalPose(motion, motion.start).lift, 0);
  assert.ok(traversalPose(motion, (motion.start + motion.enter) / 2).lift > 0);
  assert.ok(traversalPose(motion, motion.enter).lift > 48);
  assert.ok(traversalPose(motion, motion.crossing).lift > traversalPose(motion, motion.enter).lift);
  assert.ok(traversalPose(motion, motion.exit).lift > 48);
  assert.equal(traversalPose(motion, motion.end), null);
});

test('closely spaced alternating obstacles each get a full clearance pose', () => {
  const speed = .30;
  const first = planTraversal({ hitTimeMs: 1000, passedAtMs: 1000, type: 'ground' }, speed, 0);
  const next = planTraversal({ hitTimeMs: 1459, passedAtMs: 1459, type: 'overhead' }, speed, 0, first);
  assert.ok(first.exit < next.start && first.end <= next.start && next.start < next.enter);
  for (const time of [next.enter, next.crossing, next.exit]) {
    assert.deepEqual(traversalPose(next, time), { action: 'crouch', lift: 0, amount: 1 });
  }
  assert.equal(traversalPose(next, next.end), null);
});

test('scored obstacle still renders from ahead of the cat through to behind it', () => {
  const draws = [], asset = {};
  const ctx = { fillRect() {}, save() {}, restore() {}, drawImage(...args) { draws.push(args); } };
  const scene = new Scene({ getContext: () => ctx });
  scene.assets = { 'obstacle-overhead': asset };
  const obstacle = { id: 'test', hitTimeMs: 1000, type: 'overhead', status: 'passed', passedAtMs: 1000 };
  for (const time of [1000, 1500, 1800]) {
    const state = { musicTimeMs: time, durationMs: 3000, offsetMs: 0, obstacles: [obstacle] };
    scene.setState(state, .24);
    scene.drawStage(state);
  }
  assert.deepEqual(draws.map(([image, left]) => [image === asset, left + 40]), [[true, 310], [true, 190], [true, 118]]);
});

test('last successful action plays out before clear, and ready discards the previous run', () => {
  let now = 0;
  const scene = new Scene({ getContext: () => ({}) });
  const core = new Core({ now: () => now, canFinishClear: time => time >= scene.traversalEndMs });
  core.subscribe(state => scene.setState(state, .24));
  core.loadChart({ chartId: 'test', audio: 'test.mp3', durationMs: 3000, difficulty: 'normal',
    obstacles: [{ id: 'one', hitTimeMs: 1000, type: 'overhead' }] });
  core.start('test');
  now = 950;
  assert.equal(core.receiveAction({ sessionId: 'test', sequence: 1, action: 'swing_down',
    receivedAtMs: now, source: 'keyboard' }).matched, 'one');
  now = 1500;
  core.tick();
  assert.equal(core.phase, 'playing');
  assert.equal(scene.poseAt(core.getState()).amount, 1);
  now = scene.traversalEndMs;
  core.tick();
  assert.equal(core.ending.kind, 'clear');
  core.ready();
  assert.equal(scene.traversalEndMs, 0);
});

test('the friend cat cycles through the supplied four-frame animation', () => {
  assert.deepEqual([0, 260, 520, 780, 1040].map(friendCatFrameIndex), [0, 1, 2, 3, 0]);
  assert.equal(friendCatFrameIndex(-1), 0);
});

test('the clear scene crops the matching friend-cat sprite frame', () => {
  const sheet = {}, draws = [];
  const scene = new Scene({ getContext: () => ({
    fillRect() {}, save() {}, restore() {},
    drawImage(...args) { draws.push(args); },
    fillText() {}
  }) });
  scene.assets = { 'friend-cat-sheet': sheet, 'heart-full': {} };
  scene.drawStage({ musicTimeMs: 520, durationMs: 3000, offsetMs: 0,
    ending: { kind: 'clear' }, obstacles: [] });
  assert.ok(draws.some(args => args[0] === sheet &&
    args.slice(1).join(',') === '270,0,135,152,300,183,90,102'));
});

test('authored jump and crouch frames keep the cat scale without body squashing', () => {
  const draws = [];
  const ctx = {
    save() {}, restore() {}, beginPath() {}, ellipse() {}, fill() {}, translate() {}, rotate() {},
    drawImage(...args) { draws.push(args); }
  };
  const scene = new Scene({ getContext: () => ctx });
  const jumpFrame = {}, crouchFrame = {};
  scene.scale = .25;
  scene.runScaleFix = .9;
  scene.frames = Array(14);
  scene.frames[11] = jumpFrame;
  scene.frames[13] = crouchFrame;
  scene.frameBoxes = {
    11: { sx: 0, sy: 0, sw: 478, sh: 480, footX: 240 },
    13: { sx: 0, sy: 0, sw: 506, sh: 322, footX: 253 }
  };

  scene.animation = 'jump';
  scene.drawCat(11, { action: 'jump', lift: 70, amount: 1 }, false, null);
  scene.animation = 'crouch';
  scene.drawCat(13, { action: 'crouch', lift: 0, amount: 1 }, false, null);

  assert.equal(draws[0][0], jumpFrame);
  assert.equal(draws[0][8], 480 * scene.scale);
  assert.equal(draws[1][0], crouchFrame);
  assert.equal(draws[1][8], 322 * scene.scale);
});
