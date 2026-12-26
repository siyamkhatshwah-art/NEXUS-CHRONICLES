type RainEngine = {
  start: () => void;
  setMode: (mode: "rain" | "silence" | "tension") => void;
  stop: () => void;
};

type RainMode = "rain" | "silence" | "tension";

const PATTERN: Array<{ wait: number; ticks: number }> = [
  { wait: 420, ticks: 1 },
  { wait: 160, ticks: 2 },
  { wait: 420, ticks: 1 },
];

export function createRainEngine(): RainEngine {
  let context: AudioContext | null = null;
  let timer = 0;
  let mode: RainMode = "rain";
  let step = 0;
  const live: OscillatorNode[] = [];

  const ensure = () => {
    if (!context) context = new AudioContext();
    if (context.state === "suspended") void context.resume();
    return context;
  };

  const hush = () => {
    for (const oscillator of live) {
      try {
        oscillator.stop();
      } catch {
        // already stopped
      }
    }
    live.length = 0;
  };

  const tick = (gainValue: number) => {
    if (mode === "silence") return;
    const audio = ensure();
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.type = "square";
    oscillator.frequency.value = mode === "tension" ? 980 : 1480;
    gain.gain.value = gainValue;
    oscillator.connect(gain);
    gain.connect(audio.destination);
    const now = audio.currentTime;
    gain.gain.setValueAtTime(gainValue, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
    oscillator.start(now);
    oscillator.stop(now + 0.05);
    live.push(oscillator);
    oscillator.onended = () => {
      const index = live.indexOf(oscillator);
      if (index >= 0) live.splice(index, 1);
    };
  };

  const schedule = () => {
    window.clearTimeout(timer);
    if (mode === "silence") return;
    const beat = PATTERN[step % PATTERN.length];
    step += 1;
    timer = window.setTimeout(() => {
      if (mode === "silence") return;
      const gain = mode === "tension" ? 0.018 : 0.045;
      tick(gain);
      if (beat.ticks > 1) {
        window.setTimeout(() => tick(gain * 0.85), 70);
      }
      schedule();
    }, beat.wait);
  };

  return {
    start() {
      ensure();
      mode = "rain";
      step = 0;
      schedule();
    },
    setMode(next) {
      mode = next;
      if (next === "silence") {
        window.clearTimeout(timer);
        hush();
        if (context) {
          void context.suspend();
        }
        return;
      }
      if (context?.state === "suspended") void context.resume();
      schedule();
    },
    stop() {
      window.clearTimeout(timer);
      hush();
      void context?.close();
      context = null;
    },
  };
}
