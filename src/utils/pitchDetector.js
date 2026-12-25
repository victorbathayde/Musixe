const MIN_PITCH_HZ = 24; // o Si grave do baixo (30,9 Hz), mesmo frouxo
const MAX_PITCH_HZ = 1400;
const MIN_LEVEL = 0.001;
const MIN_CLARITY = 0.8; // 1 = som perfeitamente periódico
const PEAK_TOLERANCE = 0.93;
const DECIMATION = 4;

// Autocorrelação normalizada em um único atraso, de -1 a 1
const correlationAt = (samples, lag, windowSize) => {
  let product = 0;
  let energy = 0;
  for (let i = 0; i < windowSize; i++) {
    const a = samples[i];
    const b = samples[i + lag];
    product += a * b;
    energy += a * a + b * b;
  }
  return energy ? (2 * product) / energy : 0;
};

// Reduz a taxa de amostragem pela média, para a busca inicial ser leve no celular
const decimate = (samples, mean) => {
  const result = new Float32Array(Math.floor(samples.length / DECIMATION));
  for (let i = 0; i < result.length; i++) {
    let sum = 0;
    for (let j = 0; j < DECIMATION; j++) sum += samples[i * DECIMATION + j];
    result[i] = sum / DECIMATION - mean;
  }
  return result;
};

const parabolicOffset = (before, center, after) => {
  const curvature = before + after - 2 * center;
  return curvature < 0 ? (before - after) / (2 * curvature) : 0;
};

// Busca o pico perto de `guess` na taxa original e devolve o atraso com fração de amostra
const refineLag = (samples, guess, radius, maxLag) => {
  const windowSize = samples.length - maxLag - 1;
  const from = Math.max(2, Math.round(guess) - radius);
  const to = Math.min(maxLag, Math.round(guess) + radius);
  const values = [];
  for (let lag = from - 1; lag <= to + 1; lag++) values.push(correlationAt(samples, lag, windowSize));

  let best = 1;
  for (let i = 1; i < values.length - 1; i++) if (values[i] > values[best]) best = i;
  return {
    lag: from - 1 + best + parabolicOffset(values[best - 1], values[best], values[best + 1]),
    clarity: values[best]
  };
};

// Devolve a frequência em Hz, ou -1 quando não há nota clara.
export const detectPitch = (buffer, sampleRate) => {
  let mean = 0;
  for (const value of buffer) mean += value;
  mean /= buffer.length;

  let energy = 0;
  for (const value of buffer) energy += (value - mean) ** 2;
  if (Math.sqrt(energy / buffer.length) < MIN_LEVEL) return -1;

  // 1. Busca rápida em baixa resolução
  const coarse = decimate(buffer, mean);
  const coarseRate = sampleRate / DECIMATION;
  const maxLag = Math.min(Math.ceil(coarseRate / MIN_PITCH_HZ), Math.floor(coarse.length / 2));
  const windowSize = coarse.length - maxLag;
  const correlation = new Float32Array(maxLag);
  for (let lag = 0; lag < maxLag; lag++) correlation[lag] = correlationAt(coarse, lag, windowSize);

  let start = 1;
  while (start < maxLag && correlation[start] > 0) start++;

  const peaks = [];
  let best = 0;
  for (let lag = Math.max(start, 2); lag < maxLag - 1; lag++) {
    const value = correlation[lag];
    if (value > 0 && value > correlation[lag - 1] && value >= correlation[lag + 1]) {
      const offset = parabolicOffset(correlation[lag - 1], value, correlation[lag + 1]);
      const height = value - ((correlation[lag - 1] - correlation[lag + 1]) * offset) / 4;
      peaks.push({ lag: lag + offset, height });
      best = Math.max(best, height);
    }
  }
  // O primeiro pico forte é a fundamental; os seguintes são múltiplos dela
  const peak = peaks.find(({ height }) => height >= best * PEAK_TOLERANCE);
  if (!peak) return -1;

  // 2. Refina na taxa original
  const samples = buffer.map((value) => value - mean);
  const fullMaxLag = maxLag * DECIMATION;
  const single = refineLag(samples, peak.lag * DECIMATION, DECIMATION, fullMaxLag);
  if (single.clarity < MIN_CLARITY) return -1;

  // 3. Medir vários ciclos de uma vez divide o erro pelo número de ciclos
  let period = single.lag;
  for (const cycles of [2, 4, 8]) {
    if (period * cycles > fullMaxLag - 2) break;
    const multiple = refineLag(samples, period * cycles, 3, fullMaxLag);
    if (multiple.clarity < single.clarity * 0.95) break;
    period = multiple.lag / cycles;
  }

  const frequency = sampleRate / period;
  return frequency >= MIN_PITCH_HZ && frequency <= MAX_PITCH_HZ ? frequency : -1;
};
