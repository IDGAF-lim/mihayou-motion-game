'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { analyzeAudioBuffer } = require('../public/game/chart-analysis.js');

function pulseTrack({ duration = 24, bpm = 100, offsetMs = 120, sampleRate = 12800 } = {}) {
  const samples = new Float32Array(Math.floor(duration * sampleRate));
  const period = 60 / bpm;
  const phase = offsetMs / 1000;
  for (let time = phase; time < duration; time += period) {
    const start = Math.floor(time * sampleRate);
    const length = Math.floor(sampleRate * 0.07);
    for (let i = 0; i < length && start + i < samples.length; i++) {
      samples[start + i] = 0.7 * Math.sin(2 * Math.PI * 440 * i / sampleRate);
    }
  }
  return {
    sampleRate,
    numberOfChannels: 1,
    length: samples.length,
    duration: samples.length / sampleRate,
    getChannelData: () => samples
  };
}

test('audio analysis estimates a steady pulse and its phase', () => {
  const result = analyzeAudioBuffer(pulseTrack());
  assert.ok(Math.abs(result.bpm - 100) <= 1, `unexpected BPM: ${result.bpm}`);
  assert.ok(Math.abs(result.beatOffsetMs - 120) <= 30, `unexpected phase: ${result.beatOffsetMs}`);
  assert.ok(result.confidence > 0.9);
  assert.ok(result.analyzedOnsets >= 20);
});

test('audio analysis rejects undecoded, short, and rhythm-free input', () => {
  assert.throws(() => analyzeAudioBuffer(null), /尚未解码/);
  assert.throws(() => analyzeAudioBuffer({ ...pulseTrack(), duration: 3 }), /至少需要 4 秒/);
  const silence = new Float32Array(12800 * 8);
  assert.throws(() => analyzeAudioBuffer({
    sampleRate: 12800,
    numberOfChannels: 1,
    length: silence.length,
    duration: 8,
    getChannelData: () => silence
  }), /节拍特征太弱/);
});
