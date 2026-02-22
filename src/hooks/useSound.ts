// Module-level singleton AudioContext — avoids creating multiple contexts on re-renders
let ctx: AudioContext | null = null;

function getCtx(): AudioContext {
  if (!ctx) ctx = new AudioContext();
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

function playTone(
  frequency: number,
  type: OscillatorType,
  gainPeak: number,
  startTime: number,
  duration: number,
  freqEnd?: number,
): void {
  const context = getCtx();
  const osc = context.createOscillator();
  const gain = context.createGain();

  osc.connect(gain);
  gain.connect(context.destination);

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, context.currentTime + startTime);
  if (freqEnd !== undefined) {
    osc.frequency.linearRampToValueAtTime(freqEnd, context.currentTime + startTime + duration);
  }

  gain.gain.setValueAtTime(0, context.currentTime + startTime);
  gain.gain.linearRampToValueAtTime(gainPeak, context.currentTime + startTime + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + startTime + duration);

  osc.start(context.currentTime + startTime);
  osc.stop(context.currentTime + startTime + duration + 0.01);
}

export function useSound() {
  const playClick = () => {
    playTone(600, 'sine', 0.3, 0, 0.1);
  };

  const playWin = () => {
    // Ascending arpeggio: C5 → E5 → G5
    playTone(523, 'sine', 0.35, 0, 0.35);
    playTone(659, 'sine', 0.35, 0.12, 0.35);
    playTone(784, 'sine', 0.4, 0.24, 0.5);
  };

  const playDraw = () => {
    // Descending neutral sweep
    playTone(440, 'triangle', 0.3, 0, 0.4, 220);
  };

  return { playClick, playWin, playDraw };
}
