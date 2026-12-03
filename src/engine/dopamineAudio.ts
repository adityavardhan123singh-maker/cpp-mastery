// Lightweight, dependency-free Web Audio chimes for subtle reward feedback.

let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    if (!sharedCtx) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!Ctx) return null;
      sharedCtx = new Ctx();
    }
    if (sharedCtx.state === 'suspended') {
      void sharedCtx.resume();
    }
    return sharedCtx;
  } catch {
    return null;
  }
}

function playTone(
  freq: number,
  startOffsetSec: number,
  durationSec: number,
  gainPeak: number,
  type: OscillatorType = 'sine'
) {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime + startOffsetSec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + durationSec + 0.02);
  } catch {
    // Ignore audio context restrictions cleanly
  }
}

/** Crisp 2-note ascending chime for Predict / Parsons / Audit micro-wins. */
export function playMicroWinSound(enabled: boolean): void {
  if (!enabled) return;
  playTone(523.25, 0, 0.14, 0.08, 'triangle'); // C5
  playTone(659.25, 0.08, 0.2, 0.09, 'triangle'); // E5
}

/** Warm major chord arpeggio for passing all tests or closing a chapter ring. */
export function playVictorySound(enabled: boolean): void {
  if (!enabled) return;
  playTone(523.25, 0, 0.14, 0.08, 'triangle'); // C5
  playTone(659.25, 0.07, 0.14, 0.08, 'triangle'); // E5
  playTone(783.99, 0.14, 0.18, 0.09, 'triangle'); // G5
  playTone(1046.5, 0.22, 0.32, 0.1, 'sine'); // C6
}

/** Soft low nudge sound when a sprint timer finishes or tests fail. */
export function playGentleNudgeSound(enabled: boolean): void {
  if (!enabled) return;
  playTone(220, 0, 0.12, 0.05, 'sine');
}
