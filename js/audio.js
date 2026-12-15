let audioCtx = null;

export function ensureAudio() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

function playTone(freqStart, freqEnd, dur, type, vol, delay = 0) {
  if (!audioCtx) return;
  const t = audioCtx.currentTime + delay;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freqStart, t);
  if (freqEnd !== freqStart) {
    osc.frequency.exponentialRampToValueAtTime(freqEnd, t + dur);
  }
  gain.gain.setValueAtTime(vol, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(t);
  osc.stop(t + dur + 0.01);
}

export function playSound(type, muted) {
  if (muted) return;
  ensureAudio();
  if (!audioCtx) return;

  if (type === 'flap') {
    playTone(230, 520, 0.085, 'triangle', 0.18);
  } else if (type === 'point') {
    const t = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(987.77, t);
    osc.frequency.setValueAtTime(1318.51, t + 0.065);
    gain.gain.setValueAtTime(0.11, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.24);
  } else if (type === 'hit') {
    const t = audioCtx.currentTime;
    const len = Math.floor(audioCtx.sampleRate * 0.13);
    const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.28));
    }
    const noise = audioCtx.createBufferSource();
    noise.buffer = buf;
    const nGain = audioCtx.createGain();
    nGain.gain.setValueAtTime(0.32, t);
    nGain.gain.exponentialRampToValueAtTime(0.001, t + 0.13);
    noise.connect(nGain);
    nGain.connect(audioCtx.destination);
    noise.start(t);
    playTone(140, 40, 0.15, 'sawtooth', 0.25);
  } else if (type === 'die') {
    playTone(420, 95, 0.3, 'triangle', 0.14, 0.08);
  } else if (type === 'swoosh') {
    playTone(180, 420, 0.11, 'sine', 0.1);
  } else if (type === 'buy') {
    playTone(523.25, 523.25, 0.07, 'square', 0.09, 0);
    playTone(659.25, 659.25, 0.07, 'square', 0.09, 0.06);
    playTone(1046.5, 1046.5, 0.16, 'square', 0.1, 0.12);
  } else if (type === 'tick') {
    playTone(660, 660, 0.06, 'sine', 0.1);
  } else if (type === 'record') {
    playTone(659.25, 659.25, 0.08, 'triangle', 0.12, 0);
    playTone(783.99, 783.99, 0.08, 'triangle', 0.12, 0.07);
    playTone(1046.5, 1046.5, 0.18, 'triangle', 0.14, 0.14);
  }
}
