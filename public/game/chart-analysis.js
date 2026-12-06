/* Lightweight onset and beat analysis for local audio buffers. */
(function (root) {
  'use strict';

  function analyzeAudioBuffer(buffer) {
    if (!buffer || !Number.isFinite(buffer.sampleRate) ||
        !Number.isInteger(buffer.numberOfChannels) || !buffer.numberOfChannels ||
        !Number.isInteger(buffer.length)) {
      throw new Error('音频尚未解码');
    }
    if (buffer.duration < 4) throw new Error('音频过短，至少需要 4 秒才能分析节拍');

    var sampleRate = buffer.sampleRate;
    var hop = Math.max(128, Math.round(sampleRate * 0.01));
    var win = hop * 2;
    var channels = [];
    for (var c = 0; c < buffer.numberOfChannels; c++) channels.push(buffer.getChannelData(c));

    var count = Math.floor((buffer.length - win) / hop);
    var rms = new Float32Array(count);
    var flux = new Float64Array(count);
    for (var i = 0; i < count; i++) {
      var sum = 0, samples = 0, start = i * hop;
      for (var ch = 0; ch < channels.length; ch++) {
        var data = channels[ch];
        for (var j = 0; j < win; j++) {
          var value = data[start + j];
          sum += value * value;
          samples++;
        }
      }
      rms[i] = Math.sqrt(sum / samples);
      flux[i] = i ? Math.max(0, rms[i] - rms[i - 1]) : 0;
    }

    var mean = 0;
    for (i = 0; i < count; i++) mean += flux[i];
    mean /= Math.max(1, count);
    var variance = 0;
    for (i = 0; i < count; i++) variance += (flux[i] - mean) * (flux[i] - mean);
    var sd = Math.sqrt(variance / Math.max(1, count));
    if (sd < 1e-7) throw new Error('音频节拍特征太弱，请手动设置 BPM 或使用 Tap Tempo');

    var minLag = Math.max(2, Math.round(sampleRate * 60 / (hop * 180)));
    var maxLag = Math.min(count >> 1, Math.round(sampleRate * 60 / (hop * 50)));
    var byLag = new Map();
    for (var lag = minLag; lag <= maxLag; lag++) {
      var ab = 0, aa = 0, bb = 0;
      for (i = lag; i < count; i++) {
        var x = flux[i] - mean, y = flux[i - lag] - mean;
        ab += x * y;
        aa += x * x;
        bb += y * y;
      }
      byLag.set(lag, aa && bb ? ab / Math.sqrt(aa * bb) : 0);
    }
    var scores = Array.from(byLag, function (entry) {
      return { lag: entry[0], score: entry[1] };
    }).sort(function (a, b) { return b.score - a.score; });
    var strongest = scores[0];
    if (!strongest || strongest.score < 0.025) {
      throw new Error('未找到稳定节拍，请手动设置 BPM 或使用 Tap Tempo');
    }

    var ties = scores.filter(function (item) { return strongest.score - item.score < 0.012; });
    ties.sort(function (a, b) {
      var bpmA = 60 * sampleRate / (a.lag * hop);
      var bpmB = 60 * sampleRate / (b.lag * hop);
      return Math.abs(bpmA - 100) - Math.abs(bpmB - 100);
    });
    var chosen = ties[0] || strongest;
    var periodFrames = chosen.lag;
    var centerScore = byLag.get(chosen.lag) || 0;
    var previousScore = byLag.get(chosen.lag - 1);
    var nextScore = byLag.get(chosen.lag + 1);
    if (Number.isFinite(previousScore) && Number.isFinite(nextScore)) {
      var denominator = previousScore - 2 * centerScore + nextScore;
      if (Math.abs(denominator) > 1e-9) {
        periodFrames += Math.max(-0.5, Math.min(0.5,
          0.5 * (previousScore - nextScore) / denominator));
      }
    }

    var beatMs = periodFrames * hop * 1000 / sampleRate;
    var bpm = 60000 / beatMs;
    var peaks = [];
    for (i = 1; i < count - 1; i++) {
      if (flux[i] >= flux[i - 1] && flux[i] > flux[i + 1] &&
          flux[i] > mean + sd * 0.12) {
        peaks.push({ timeMs: i * hop * 1000 / sampleRate, strength: flux[i] });
      }
    }
    if (peaks.length < 4) {
      throw new Error('有效起音太少，无法可靠估计起拍偏移；可手动微调');
    }

    var phaseBins = Math.max(1, Math.round(periodFrames));
    var votes = new Float64Array(phaseBins);
    peaks.forEach(function (peak) {
      var phase = Math.round((peak.timeMs / beatMs % 1) * phaseBins) % phaseBins;
      votes[phase] += peak.strength;
    });
    var bestPhase = 0, bestVote = -1;
    for (i = 0; i < phaseBins; i++) {
      var vote = votes[i] +
        votes[(i + phaseBins - 1) % phaseBins] * 0.6 +
        votes[(i + 1) % phaseBins] * 0.6;
      if (vote > bestVote) { bestVote = vote; bestPhase = i; }
    }
    var offsetMs = Math.round(bestPhase * beatMs / phaseBins);
    if (offsetMs >= beatMs - hop * 1000 / sampleRate) offsetMs = 0;

    var strengths = peaks.map(function (peak) { return peak.strength; })
      .sort(function (a, b) { return a - b; });
    var scale = strengths[Math.floor(strengths.length * 0.85)] ||
      strengths[strengths.length - 1] || 1;
    var onsets = peaks.map(function (peak) {
      return { timeMs: Math.round(peak.timeMs), strength: Math.min(1, peak.strength / scale) };
    });
    return {
      bpm: Math.round(bpm * 10) / 10,
      beatOffsetMs: offsetMs,
      confidence: Math.max(0, Math.min(1, strongest.score)),
      onsets: onsets,
      analyzedOnsets: peaks.length
    };
  }

  var api = Object.freeze({ analyzeAudioBuffer: analyzeAudioBuffer });
  root.MihayouChartAnalysis = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
