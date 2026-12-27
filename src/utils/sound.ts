// Web Audio API synth effects + Vietnamese/English Speech Synthesis (no external audio assets required)

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (Ctx) {
      audioCtx = new Ctx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume = 0.14,
  delay = 0
) {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch {
    // Ignore audio context errors on restricted autoplay
  }
}

export function playClick(enabled: boolean) {
  if (!enabled) return;
  playTone(540, 0.07, 'triangle', 0.1);
}

export function playPop(enabled: boolean) {
  if (!enabled) return;
  playTone(420, 0.06, 'sine', 0.12, 0);
  playTone(680, 0.08, 'sine', 0.12, 0.04);
}

export function playCorrect(enabled: boolean) {
  if (!enabled) return;
  playTone(523.25, 0.12, 'triangle', 0.16, 0); // C5
  playTone(659.25, 0.12, 'triangle', 0.16, 0.09); // E5
  playTone(783.99, 0.22, 'triangle', 0.18, 0.18); // G5
}

export function playWrong(enabled: boolean) {
  if (!enabled) return;
  playTone(300, 0.15, 'sawtooth', 0.09, 0);
  playTone(230, 0.22, 'sawtooth', 0.09, 0.12);
}

export function playFanfare(enabled: boolean) {
  if (!enabled) return;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, idx) => {
    playTone(n, idx === notes.length - 1 ? 0.45 : 0.14, 'triangle', 0.18, idx * 0.11);
  });
}

export function stopSpeaking() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}

export function speakText(text: string, lang: 'vi-VN' | 'en-US' = 'vi-VN', enabled = true) {
  if (!enabled || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang;
    utter.rate = lang === 'en-US' ? 0.88 : 0.96;
    utter.pitch = lang === 'vi-VN' ? 1.08 : 1.02;

    const voices = window.speechSynthesis.getVoices();
    const matched = voices.find((v) => v.lang.toLowerCase().startsWith(lang.slice(0, 2).toLowerCase()));
    if (matched) {
      utter.voice = matched;
    }
    window.speechSynthesis.speak(utter);
  } catch {
    // ignore speech errors
  }
}
