/**
 * Procedural gritty industrial/electronic Web Audio engine for the
 * Nexus Chronicles interactive graphic-novel experience.
 * Starts only on explicit user gesture and cleans up cleanly on dispose.
 */
export type ExperienceAudio = {
  start: () => void;
  setMuted: (muted: boolean) => void;
  playStaticWipe: () => void;
  playRelicSelect: () => void;
  playShatter: () => void;
  setChannelIntensity: (level: number) => void;
  dispose: () => void;
};

function makeDistortionCurve(amount: number): Float32Array<ArrayBuffer> {
  const samples = 256;
  const buffer = new ArrayBuffer(samples * Float32Array.BYTES_PER_ELEMENT);
  const curve = new Float32Array(buffer);
  for (let i = 0; i < samples; i += 1) {
    const x = (i * 2) / samples - 1;
    curve[i] = ((3 + amount) * x * 20 * (Math.PI / 180)) / (Math.PI + amount * Math.abs(x));
  }
  return curve;
}

export function createExperienceAudio(): ExperienceAudio {
  let ctx: AudioContext | null = null;
  let master: GainNode | null = null;
  let channelGain: GainNode | null = null;
  let channelOsc: OscillatorNode | null = null;
  let loopId = 0;
  let step = 0;
  let started = false;
  let muted = false;

  const ensureContext = () => {
    if (ctx) return ctx;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    ctx = new AudioCtx();
    master = ctx.createGain();
    master.gain.value = muted ? 0 : 0.24;
    master.connect(ctx.destination);

    // Continuous resonant channel hum (controlled during Hold-to-Seal)
    channelOsc = ctx.createOscillator();
    channelOsc.type = "sawtooth";
    channelOsc.frequency.value = 92;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 340;
    channelGain = ctx.createGain();
    channelGain.gain.value = 0;
    channelOsc.connect(filter);
    filter.connect(channelGain);
    channelGain.connect(master);
    channelOsc.start();
    return ctx;
  };

  const triggerStep = () => {
    if (!ctx || !master || muted || ctx.state !== "running") return;
    const now = ctx.currentTime;
    const beat = step % 16;

    // Gritty industrial kick on beats 0, 4, 8, 10, 12
    if (beat === 0 || beat === 4 || beat === 8 || beat === 10 || beat === 12) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(118, now);
      osc.frequency.exponentialRampToValueAtTime(34, now + 0.14);
      gain.gain.setValueAtTime(0.65, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.connect(gain);
      gain.connect(master);
      osc.start(now);
      osc.stop(now + 0.2);
    }

    // Distorted dark synth bassline (D minor / Phrygian industrial pulse)
    const notes = [73.42, 73.42, 77.78, 73.42, 65.41, 73.42, 87.31, 77.78];
    if (beat % 2 === 0) {
      const osc = ctx.createOscillator();
      const shaper = ctx.createWaveShaper();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(notes[(beat / 2) % notes.length], now);
      shaper.curve = makeDistortionCurve(28);
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(420, now);
      filter.frequency.exponentialRampToValueAtTime(140, now + 0.15);
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
      osc.connect(shaper);
      shaper.connect(filter);
      filter.connect(gain);
      gain.connect(master);
      osc.start(now);
      osc.stop(now + 0.19);
    }

    // Metallic off-beat industrial hat
    if (beat % 2 === 1) {
      const bufferSize = Math.floor(ctx.sampleRate * 0.045);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i += 1) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.28));
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      const hp = ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = 5400;
      const gain = ctx.createGain();
      gain.gain.value = beat % 4 === 3 ? 0.14 : 0.07;
      noise.connect(hp);
      hp.connect(gain);
      gain.connect(master);
      noise.start(now);
    }

    step += 1;
  };

  const start = () => {
    const audio = ensureContext();
    if (!audio) return;
    if (audio.state === "suspended") {
      void audio.resume().catch(() => undefined);
    }
    if (started) return;
    started = true;
    // 116 BPM sixteenth-note step (~129ms)
    loopId = window.setInterval(triggerStep, 129);
  };

  const setMuted = (nextMuted: boolean) => {
    muted = nextMuted;
    if (master && ctx) {
      master.gain.setTargetAtTime(muted ? 0 : 0.24, ctx.currentTime, 0.04);
    }
  };

  const playStaticWipe = () => {
    const audio = ensureContext();
    if (!audio || !master || muted) return;
    const now = audio.currentTime;
    const len = Math.floor(audio.sampleRate * 0.28);
    const buffer = audio.createBuffer(1, len, audio.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i += 1) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    }
    const src = audio.createBufferSource();
    src.buffer = buffer;
    const bp = audio.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(600, now);
    bp.frequency.exponentialRampToValueAtTime(3600, now + 0.24);
    const gain = audio.createGain();
    gain.gain.setValueAtTime(0.32, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.27);
    src.connect(bp);
    bp.connect(gain);
    gain.connect(master);
    src.start(now);
  };

  const playRelicSelect = () => {
    const audio = ensureContext();
    if (!audio || !master || muted) return;
    const now = audio.currentTime;
    [293.66, 440, 587.33].forEach((freq, i) => {
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.04);
      gain.gain.setValueAtTime(0.16, now + i * 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42 + i * 0.04);
      osc.connect(gain);
      gain.connect(master!);
      osc.start(now + i * 0.04);
      osc.stop(now + 0.48 + i * 0.04);
    });
  };

  const playShatter = () => {
    const audio = ensureContext();
    if (!audio || !master || muted) return;
    const now = audio.currentTime;
    // Deep impact sub-drop + crystalline shard burst
    const sub = audio.createOscillator();
    const subGain = audio.createGain();
    sub.type = "sine";
    sub.frequency.setValueAtTime(110, now);
    sub.frequency.exponentialRampToValueAtTime(26, now + 0.7);
    subGain.gain.setValueAtTime(0.75, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.75);
    sub.connect(subGain);
    subGain.connect(master);
    sub.start(now);
    sub.stop(now + 0.78);

    const len = Math.floor(audio.sampleRate * 0.55);
    const buf = audio.createBuffer(1, len, audio.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < len; i += 1) {
      ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.22));
    }
    const burst = audio.createBufferSource();
    burst.buffer = buf;
    const hp = audio.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 1800;
    const g = audio.createGain();
    g.gain.setValueAtTime(0.45, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.52);
    burst.connect(hp);
    hp.connect(g);
    g.connect(master);
    burst.start(now);
  };

  const setChannelIntensity = (level: number) => {
    if (!ctx || !channelGain || !channelOsc) return;
    const clamped = Math.max(0, Math.min(1, level));
    const now = ctx.currentTime;
    channelGain.gain.setTargetAtTime(muted ? 0 : clamped * 0.24, now, 0.05);
    channelOsc.frequency.setTargetAtTime(92 + clamped * 168, now, 0.05);
  };

  const dispose = () => {
    if (loopId) window.clearInterval(loopId);
    loopId = 0;
    started = false;
    try {
      channelOsc?.stop();
    } catch {
      // ignore already stopped oscillator
    }
    if (ctx && ctx.state !== "closed") {
      void ctx.close().catch(() => undefined);
    }
    ctx = null;
    master = null;
    channelGain = null;
    channelOsc = null;
  };

  return {
    start,
    setMuted,
    playStaticWipe,
    playRelicSelect,
    playShatter,
    setChannelIntensity,
    dispose,
  };
}
