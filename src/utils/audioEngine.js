// Central Audio Engine using native Web Audio API

let audioCtx = null;

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

// 1. METRONOME SCHEDULER
let nextNoteTime = 0.0;
let timerID = null;
const lookahead = 25.0; // ms
const scheduleAheadTime = 0.1; // seconds
let currentBeat = 0;
let bpmSetting = 120;

// As telas se inscrevem para acompanhar o áudio; só a AudioToolbar inicia e para o som.
const beatListeners = new Set();
const stepListeners = new Set();

const subscribe = (listeners) => (listener) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export const subscribeToBeats = subscribe(beatListeners);
export const subscribeToSteps = subscribe(stepListeners);

export const startMetronome = () => {
  stopMetronome();
  const ctx = getAudioContext();
  nextNoteTime = ctx.currentTime;
  currentBeat = 0;

  function scheduler() {
    while (nextNoteTime < ctx.currentTime + scheduleAheadTime) {
      scheduleNote(currentBeat, nextNoteTime);
      
      const secondsPerBeat = 60.0 / bpmSetting;
      
      // Callback for UI updates
      const beatNum = currentBeat;
      setTimeout(() => {
        beatListeners.forEach((listener) => listener(beatNum));
      }, Math.max(0, (nextNoteTime - ctx.currentTime) * 1000));

      nextNoteTime += secondsPerBeat;
      currentBeat = (currentBeat + 1) % 4; // 4/4 time
    }
    timerID = setTimeout(scheduler, lookahead);
  }

  function scheduleNote(beat, time) {
    const osc = ctx.createOscillator();
    const envelope = ctx.createGain();

    osc.type = "sine";
    // First beat is higher pitch
    osc.frequency.value = beat === 0 ? 1000 : 600;

    envelope.gain.setValueAtTime(1, time);
    envelope.gain.exponentialRampToValueAtTime(0.001, time + 0.05);

    osc.connect(envelope);
    envelope.connect(ctx.destination);

    osc.start(time);
    osc.stop(time + 0.06);
  }

  scheduler();
};

export const stopMetronome = () => {
  if (timerID) {
    clearTimeout(timerID);
    timerID = null;
  }
};

export const updateMetronomeBpm = (bpm) => {
  bpmSetting = bpm;
};

// 1.5 DRUM SEQUENCER SCHEDULER
let seqTimerID = null;
let seqNextNoteTime = 0.0;
let seqCurrentStep = 0;
let seqBpmSetting = 120;
let seqGrid = {};

function playKick(ctx, time) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.frequency.setValueAtTime(120, time);
  osc.frequency.exponentialRampToValueAtTime(0.01, time + 0.15);
  gain.gain.setValueAtTime(0.8, time);
  gain.gain.exponentialRampToValueAtTime(0.01, time + 0.15);
  osc.start(time);
  osc.stop(time + 0.16);
}

function playSnare(ctx, time) {
  const bufferSize = ctx.sampleRate * 0.15;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = "highpass";
  filter.frequency.value = 1200;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.4, time);
  gain.gain.exponentialRampToValueAtTime(0.01, time + 0.15);
  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  noise.start(time);
  noise.stop(time + 0.15);
}

function playHiHat(ctx, time) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(10000, time);
  gain.gain.setValueAtTime(0.15, time);
  gain.gain.exponentialRampToValueAtTime(0.01, time + 0.04);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(time);
  osc.stop(time + 0.05);
}

function playCowbell(ctx, time) {
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();
  
  osc1.type = "square";
  osc1.frequency.value = 540;
  osc2.type = "square";
  osc2.frequency.value = 800;
  
  filter.type = "bandpass";
  filter.frequency.value = 800;
  
  gain.gain.setValueAtTime(0.2, time);
  gain.gain.exponentialRampToValueAtTime(0.01, time + 0.2);
  
  osc1.connect(filter);
  osc2.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  
  osc1.start(time);
  osc2.start(time);
  osc1.stop(time + 0.2);
  osc2.stop(time + 0.2);
}

export const startSequencer = () => {
  stopSequencer();
  const ctx = getAudioContext();
  seqNextNoteTime = ctx.currentTime;
  seqCurrentStep = 0;

  function scheduler() {
    while (seqNextNoteTime < ctx.currentTime + scheduleAheadTime) {
      const step = seqCurrentStep;
      if (seqGrid.kick && seqGrid.kick[step]) playKick(ctx, seqNextNoteTime);
      if (seqGrid.snare && seqGrid.snare[step]) playSnare(ctx, seqNextNoteTime);
      if (seqGrid.hihat && seqGrid.hihat[step]) playHiHat(ctx, seqNextNoteTime);
      if (seqGrid.cowbell && seqGrid.cowbell[step]) playCowbell(ctx, seqNextNoteTime);

      setTimeout(() => {
        stepListeners.forEach((listener) => listener(step));
      }, Math.max(0, (seqNextNoteTime - ctx.currentTime) * 1000));

      const secondsPerBeat = 60.0 / seqBpmSetting;
      const secondsPerStep = secondsPerBeat / 4;
      seqNextNoteTime += secondsPerStep;
      seqCurrentStep = (seqCurrentStep + 1) % 16;
    }
    seqTimerID = setTimeout(scheduler, lookahead);
  }

  scheduler();
};

export const stopSequencer = () => {
  if (seqTimerID) {
    clearTimeout(seqTimerID);
    seqTimerID = null;
  }
};

export const updateSequencerBpm = (bpm) => {
  seqBpmSetting = bpm;
};

export const updateSequencerGrid = (grid) => {
  seqGrid = grid;
};

// 2. SYNTHESIZER FOR CHORDS & NOTES
export const playNote = (frequency, duration = 1.0, type = "sine") => {
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.type = type;
    osc.frequency.value = frequency;

    gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    osc.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (error) {
    console.error("Erro ao tocar nota:", error);
  }
};

export const playChord = (frequencies, duration = 1.5, type = "triangle") => {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    
    // Play with a slight strum delay (arpeggiated look/feel)
    frequencies.forEach((freq, index) => {
      if (freq <= 0) return;
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.type = type;
      osc.frequency.value = freq;

      const noteOn = now + index * 0.04; // 40ms strum delay

      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.setValueAtTime(0.2, noteOn);
      gainNode.gain.exponentialRampToValueAtTime(0.001, noteOn + duration);

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start(noteOn);
      osc.stop(noteOn + duration + 0.1);
    });
  } catch (error) {
    console.error("Erro ao tocar acorde:", error);
  }
};

// 3. MIC INPUT PITCH DETECTOR FOR TUNER
let analyser = null;
let micStream = null;
let source = null;
let micRequestId = 0;

// Retorna null se o afinador for fechado enquanto a permissão está pendente.
export const startMicInput = async () => {
  stopMicInput();
  const requestId = micRequestId;
  const ctx = getAudioContext();
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
  if (requestId !== micRequestId) {
    stream.getTracks().forEach(track => track.stop());
    return null;
  }
  micStream = stream;
  source = ctx.createMediaStreamSource(micStream);
  analyser = ctx.createAnalyser();
  analyser.fftSize = 2048;
  source.connect(analyser);
  return analyser;
};

export const stopMicInput = () => {
  micRequestId += 1;
  if (micStream) {
    micStream.getTracks().forEach(track => track.stop());
    micStream = null;
  }
  if (source) {
    source.disconnect();
    source = null;
  }
  analyser = null;
};

const MIN_PITCH_HZ = 60;
const PEAK_TOLERANCE = 0.9;

// Normalized autocorrelation: accurate even with quiet signals. Returns -1 when no pitch is found.
export const detectPitch = (buffer, sampleRate) => {
  const maxLag = Math.min(Math.ceil(sampleRate / MIN_PITCH_HZ), Math.floor(buffer.length / 2));
  const windowSize = buffer.length - maxLag;

  let energy = 0;
  for (let i = 0; i < windowSize; i++) energy += buffer[i] * buffer[i];
  if (Math.sqrt(energy / windowSize) < 0.01) return -1; // too quiet

  const correlation = new Float32Array(maxLag);
  let laggedEnergy = energy;
  for (let lag = 0; lag < maxLag; lag++) {
    let sum = 0;
    for (let i = 0; i < windowSize; i++) sum += buffer[i] * buffer[i + lag];
    correlation[lag] = (2 * sum) / (energy + laggedEnergy);
    laggedEnergy += buffer[lag + windowSize] ** 2 - buffer[lag] ** 2;
  }

  // Skip the peak at lag zero, then collect the remaining peaks
  let start = 1;
  while (start < maxLag && correlation[start] > 0) start++;

  const peaks = [];
  let best = 0;
  for (let lag = start + 1; lag < maxLag - 1; lag++) {
    const value = correlation[lag];
    if (value > 0 && value > correlation[lag - 1] && value >= correlation[lag + 1]) {
      peaks.push(lag);
      best = Math.max(best, value);
    }
  }
  if (best < 0.5) return -1; // noise, no clear pitch

  // The first strong peak is the fundamental; later ones are its multiples
  const peak = peaks.find((lag) => correlation[lag] >= best * PEAK_TOLERANCE);
  const before = correlation[peak - 1];
  const after = correlation[peak + 1];
  const curvature = before + after - 2 * correlation[peak];
  const offset = curvature ? (before - after) / (2 * curvature) : 0;

  return sampleRate / (peak + offset);
};
