type OvertureAudio = {
  unlock: () => Promise<void>;
  toll: () => void;
  hairline: () => void;
  setMuted: (muted: boolean) => void;
  stop: () => void;
};

export function createOvertureAudio(): OvertureAudio {
  let context: AudioContext | null = null;
  let master: GainNode | null = null;
  let drone: OscillatorNode | null = null;
  let muted = false;

  const ensure = async () => {
    if (!context) {
      context = new AudioContext();
      master = context.createGain();
      master.gain.value = muted ? 0 : 0.9;
      master.connect(context.destination);
    }
    if (context.state === "suspended") await context.resume();
    return context;
  };

  const tone = (
    frequency: number,
    start: number,
    duration: number,
    gainValue: number,
    type: OscillatorType = "sine",
  ) => {
    if (!context || !master) return;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    const now = context.currentTime + start;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainValue, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    oscillator.connect(gain);
    gain.connect(master);
    oscillator.start(now);
    oscillator.stop(now + duration + 0.05);
  };

  return {
    async unlock() {
      await ensure();
    },
    toll() {
      if (!context || !master) return;
      tone(196, 0, 2.8, 0.16);
      tone(392, 0.02, 2.2, 0.08);
      tone(587, 0.04, 1.6, 0.04);
      tone(784, 0.08, 1.1, 0.025);
      if (!drone) {
        drone = context.createOscillator();
        const gain = context.createGain();
        drone.type = "sine";
        drone.frequency.value = 41;
        gain.gain.value = 0.07;
        drone.connect(gain);
        gain.connect(master);
        drone.start();
      }
      tone(110, 0.2, 3.4, 0.035);
      tone(165, 0.45, 3.2, 0.03);
      tone(220, 0.7, 3.0, 0.025);
    },
    hairline() {
      tone(1760, 0, 0.18, 0.08, "triangle");
      tone(2480, 0.02, 0.12, 0.04, "sine");
      tone(92, 0, 0.45, 0.1, "sine");
    },
    setMuted(next) {
      muted = next;
      if (master && context) {
        master.gain.setTargetAtTime(muted ? 0 : 0.9, context.currentTime, 0.03);
      }
    },
    stop() {
      try {
        drone?.stop();
      } catch {
        // already stopped
      }
      drone = null;
      void context?.close();
      context = null;
      master = null;
    },
  };
}
