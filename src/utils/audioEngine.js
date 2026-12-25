// Central Audio Engine using native Web Audio API

let audioCtx = null;

let isMicActive = false;

// No iPhone, "playback" toca mesmo com a chave no silencioso. O microfone exige "play-and-record".
function setAudioSession(type) {
  try {
    if (navigator.audioSession) navigator.audioSession.type = type;
  } catch (error) {
    console.warn("Sessão de áudio não ajustada:", error);
  }
}

function resumeContext() {
  // Além de "suspended", o iOS usa "interrupted" após ligação, bloqueio de tela ou troca de app
  if (audioCtx && audioCtx.state !== "running" && audioCtx.state !== "closed") {
    audioCtx.resume().catch(() => {}); // sem toque do usuário o navegador recusa; o próximo toque tenta de novo
  }
}

function getAudioContext() {
  if (!isMicActive) setAudioSession("playback");
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    document.addEventListener("click", resumeContext, true);
    document.addEventListener("touchend", resumeContext, true); // no iOS, tocar em área vazia não gera click
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) resumeContext();
    });
  }
  resumeContext();
  return audioCtx;
}

// Celulares só liberam o som dentro do próprio toque: chame direto no onClick.
export const unlockAudio = () => {
  getAudioContext();
};

export const isAudioRunning = () => audioCtx?.state === "running";

// 1. METRONOME SCHEDULER
let nextNoteTime = 0.0;
let timerID = null;
const lookahead = 25.0; // ms
const scheduleAheadTime = 0.1; // seconds
const startDelay = 0.05; // seconds
let currentBeat = 0;
let bpmSetting = 120;
let beatsPerBar = 4;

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
  nextNoteTime = ctx.currentTime + startDelay;
  currentBeat = 0;

  function scheduler() {
    // Áudio ainda bloqueado, ou timers atrasados em segundo plano: retoma daqui, sem rajada de cliques
    if (ctx.state !== "running" || nextNoteTime < ctx.currentTime) {
      nextNoteTime = ctx.currentTime + startDelay;
    }
    if (ctx.state !== "running") {
      timerID = setTimeout(scheduler, lookahead);
      return;
    }
    while (nextNoteTime < ctx.currentTime + scheduleAheadTime) {
      scheduleNote(currentBeat, nextNoteTime);
      
      const secondsPerBeat = 60.0 / bpmSetting;
      
      // Callback for UI updates
      const beatNum = currentBeat;
      setTimeout(() => {
        beatListeners.forEach((listener) => listener(beatNum));
      }, Math.max(0, (nextNoteTime - ctx.currentTime) * 1000));

      nextNoteTime += secondsPerBeat;
      currentBeat = (currentBeat + 1) % beatsPerBar;
    }
    timerID = setTimeout(scheduler, lookahead);
  }

  function scheduleNote(beat, time) {
    const osc = ctx.createOscillator();
    const envelope = ctx.createGain();

    // Alto-falantes de celular quase não reproduzem graves, por isso o clique é agudo
    osc.type = "triangle";
    osc.frequency.value = beat === 0 ? 1760 : 1175;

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

export const updateBeatsPerBar = (beats) => {
  beatsPerBar = beats;
  if (currentBeat >= beats) currentBeat = 0;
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
  osc.type = "triangle"; // os harmônicos deixam o bumbo audível no celular
  osc.frequency.setValueAtTime(180, time);
  osc.frequency.exponentialRampToValueAtTime(45, time + 0.15);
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
  seqNextNoteTime = ctx.currentTime + startDelay;
  seqCurrentStep = 0;

  function scheduler() {
    if (ctx.state !== "running" || seqNextNoteTime < ctx.currentTime) {
      seqNextNoteTime = ctx.currentTime + startDelay;
    }
    if (ctx.state !== "running") {
      seqTimerID = setTimeout(scheduler, lookahead);
      return;
    }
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
    // Divide o volume entre as cordas para o acorde não distorcer
    const peak = Math.min(0.2, 0.9 / frequencies.length);
    
    // Play with a slight strum delay (arpeggiated look/feel)
    frequencies.forEach((freq, index) => {
      if (freq <= 0) return;
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.type = type;
      osc.frequency.value = freq;

      const noteOn = now + index * 0.04; // 40ms strum delay

      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.setValueAtTime(0, noteOn);
      gainNode.gain.linearRampToValueAtTime(peak, noteOn + 0.005);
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

// Os filtros de voz do celular tratam uma nota sustentada como ruído e a distorcem
const MIC_CONSTRAINTS = {
  audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
  video: false
};

// Retorna null se o afinador for fechado enquanto a permissão está pendente.
export const startMicInput = async () => {
  stopMicInput();
  const requestId = micRequestId;
  isMicActive = true;
  setAudioSession("play-and-record");
  const ctx = getAudioContext();
  let stream;
  try {
    stream = await navigator.mediaDevices.getUserMedia(MIC_CONSTRAINTS);
  } catch (error) {
    if (requestId === micRequestId) stopMicInput();
    throw error;
  }
  if (requestId !== micRequestId) {
    stream.getTracks().forEach(track => track.stop());
    return null;
  }
  resumeContext(); // o pedido de permissão pode ter suspendido o áudio
  micStream = stream;
  source = ctx.createMediaStreamSource(micStream);
  analyser = ctx.createAnalyser();
  analyser.fftSize = 8192; // ~170 ms: vários ciclos até das cordas graves do baixo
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
  if (isMicActive) {
    isMicActive = false;
    setAudioSession("playback"); // sem isto o iPhone mantém o som baixo, no modo de chamada
  }
};
