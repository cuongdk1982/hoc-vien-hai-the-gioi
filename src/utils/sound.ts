// Web Audio API synth effects + 3-Layer Guaranteed Vietnamese Speech Engine:
// Layer 1: Pre-recorded authentic Vietnamese & English MP3 clips bundled on same origin (100% reliable!)
// Layer 2: Same-origin hidden `no-referrer` srcdoc iframe <audio> for dynamic math/custom names (strips Referer -> HTTP 200!)
// Layer 3: Strict native vi-VN device voice fallback (NEVER speaks Vietnamese with an English voice!)

import { BUNDLED_AUDIO_MAP } from '../data/audioManifest';

export type VoiceMode = 'auto' | 'online' | 'device';
const VOICE_MODE_KEY = 'hvhtg_voice_mode_v1';

let audioCtx: AudioContext | null = null;
let cachedVoices: SpeechSynthesisVoice[] = [];
let activeTtsAudio: HTMLAudioElement | null = null;
let ttsRunId = 0;
let noRefIframe: HTMLIFrameElement | null = null;

function refreshVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  try {
    const list = window.speechSynthesis.getVoices();
    if (list && list.length > 0) {
      cachedVoices = list;
    }
  } catch {
    // ignore
  }
  return cachedVoices;
}

function ensureNoReferrerIframe(): HTMLIFrameElement | null {
  if (typeof document === 'undefined') return null;
  if (noRefIframe && document.body.contains(noRefIframe)) {
    return noRefIframe;
  }
  try {
    const iframe = document.createElement('iframe');
    iframe.id = 'hvhtg-tts-frame';
    iframe.style.position = 'fixed';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    iframe.style.opacity = '0';
    iframe.style.pointerEvents = 'none';
    iframe.setAttribute('aria-hidden', 'true');
    iframe.srcdoc =
      '<!doctype html><html><head><meta charset="utf-8"><meta name="referrer" content="no-referrer"></head><body></body></html>';
    document.body.appendChild(iframe);
    noRefIframe = iframe;
    return iframe;
  } catch {
    return null;
  }
}

if (typeof window !== 'undefined') {
  if ('speechSynthesis' in window) {
    refreshVoices();
    try {
      window.speechSynthesis.addEventListener('voiceschanged', refreshVoices);
    } catch {
      window.speechSynthesis.onvoiceschanged = refreshVoices;
    }
  }
  // Prepare hidden no-referrer iframe early so audio.play() runs synchronously inside user clicks
  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', () => ensureNoReferrerIframe(), { once: true });
  } else {
    ensureNoReferrerIframe();
  }
}

export function getVoiceMode(): VoiceMode {
  try {
    const saved = localStorage.getItem(VOICE_MODE_KEY);
    if (saved === 'auto' || saved === 'online' || saved === 'device') return saved;
  } catch {
    // ignore
  }
  return 'auto';
}

export function setVoiceMode(mode: VoiceMode): void {
  try {
    localStorage.setItem(VOICE_MODE_KEY, mode);
  } catch {
    // ignore
  }
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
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
    // Ignore audio context errors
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
  playTone(523.25, 0.12, 'triangle', 0.16, 0);
  playTone(659.25, 0.12, 'triangle', 0.16, 0.09);
  playTone(783.99, 0.22, 'triangle', 0.18, 0.18);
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

function isVietnameseVoice(v: SpeechSynthesisVoice): boolean {
  const normLang = (v.lang || '').toLowerCase().replace('_', '-');
  const normName = (v.name || '').toLowerCase();
  if (normLang === 'vi' || normLang.startsWith('vi-')) return true;
  if (
    normName.includes('vietnam') ||
    normName.includes('tiếng việt') ||
    normName.includes('tieng viet') ||
    normName.includes('hoaimy') ||
    normName.includes('namminh')
  ) {
    return true;
  }
  return false;
}

export function findBestVietnameseVoice(): SpeechSynthesisVoice | null {
  const voices = refreshVoices();
  const viVoices = voices.filter(isVietnameseVoice);
  if (viVoices.length === 0) return null;

  const score = (v: SpeechSynthesisVoice): number => {
    const n = v.name.toLowerCase();
    if (n.includes('hoaimy')) return 100;
    if (n.includes('google') && (n.includes('việt') || n.includes('viet'))) return 95;
    if (n.includes('linh')) return 90;
    if (n.includes('namminh')) return 85;
    if (n.includes('natural') || n.includes('neural') || n.includes('online')) return 80;
    if (v.lang.toLowerCase().replace('_', '-') === 'vi-vn') return 60;
    return 40;
  };

  viVoices.sort((a, b) => score(b) - score(a));
  return viVoices[0];
}

function findBestEnglishVoice(): SpeechSynthesisVoice | null {
  const voices = refreshVoices();
  const enVoices = voices.filter((v) =>
    (v.lang || '').toLowerCase().replace('_', '-').startsWith('en')
  );
  if (enVoices.length === 0) return null;
  return (
    enVoices.find(
      (v) => v.lang.toLowerCase().includes('en-us') && v.name.toLowerCase().includes('google')
    ) ||
    enVoices.find((v) => v.lang.toLowerCase().includes('en-us')) ||
    enVoices[0]
  );
}

export function getVietnameseVoiceSummary(): {
  hasDeviceViVoice: boolean;
  deviceVoiceName: string | null;
  mode: VoiceMode;
  bundledClipCount: number;
} {
  const vi = findBestVietnameseVoice();
  return {
    hasDeviceViVoice: Boolean(vi),
    deviceVoiceName: vi ? `${vi.name} (${vi.lang})` : null,
    mode: getVoiceMode(),
    bundledClipCount: Object.keys(BUNDLED_AUDIO_MAP).length,
  };
}

export function cleanSpeechText(raw: string): string {
  return raw
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, ' ')
    .replace(/___+/g, ' chỗ trống ')
    .replace(/×/g, ' nhân ')
    .replace(/÷/g, ' chia ')
    .replace(/−/g, ' trừ ')
    .replace(/\s+/g, ' ')
    .trim();
}

function splitTextIntoChunks(text: string, maxLen = 155): string[] {
  const clean = cleanSpeechText(text);
  if (!clean) return [];
  if (clean.length <= maxLen) return [clean];

  const chunks: string[] = [];
  const sentences = clean.split(/(?<=[.!?…,:;])\s+/);
  let buf = '';

  for (const s of sentences) {
    if ((buf + ' ' + s).trim().length <= maxLen) {
      buf = (buf + ' ' + s).trim();
    } else {
      if (buf) chunks.push(buf);
      if (s.length <= maxLen) {
        buf = s;
      } else {
        const words = s.split(/\s+/);
        let wordBuf = '';
        for (const w of words) {
          if ((wordBuf + ' ' + w).trim().length <= maxLen) {
            wordBuf = (wordBuf + ' ' + w).trim();
          } else {
            if (wordBuf) chunks.push(wordBuf);
            wordBuf = w;
          }
        }
        buf = wordBuf;
      }
    }
  }
  if (buf) chunks.push(buf);
  return chunks;
}

function playAudioElement(
  url: string,
  runId: number,
  useNoReferrerFrame: boolean,
  rate?: number
): Promise<boolean> {
  return new Promise((resolve) => {
    if (runId !== ttsRunId) {
      resolve(false);
      return;
    }
    try {
      let audio: HTMLAudioElement;
      if (useNoReferrerFrame) {
        const frame = ensureNoReferrerIframe();
        const doc = frame?.contentDocument;
        if (doc && doc.body) {
          doc.body.innerHTML = '';
          audio = doc.createElement('audio');
          audio.src = url;
          audio.preload = 'auto';
          doc.body.appendChild(audio);
        } else {
          audio = new Audio(url);
        }
      } else {
        audio = new Audio(url);
        audio.preload = 'auto';
      }

      activeTtsAudio = audio;
      if (rate && rate !== 1) {
        try {
          audio.playbackRate = rate;
        } catch {
          // ignore unsupported playbackRate
        }
      }

      const finish = (ok: boolean) => {
        if (activeTtsAudio === audio) activeTtsAudio = null;
        audio.onended = null;
        audio.onerror = null;
        resolve(ok);
      };

      audio.onended = () => finish(true);
      audio.onerror = () => finish(false);

      const p = audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => finish(false));
      }
    } catch {
      resolve(false);
    }
  });
}

function speakViaDeviceVoice(text: string, lang: 'vi-VN' | 'en-US', rate?: number): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  const voice = lang === 'vi-VN' ? findBestVietnameseVoice() : findBestEnglishVoice();
  if (!voice) return false;
  try {
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang;
    utter.voice = voice;
    utter.rate = rate ?? (lang === 'en-US' ? 0.88 : 0.96);
    utter.pitch = lang === 'vi-VN' ? 1.05 : 1.02;
    window.speechSynthesis.speak(utter);
    return true;
  } catch {
    return false;
  }
}

async function playDynamicOnlineTts(
  text: string,
  lang: 'vi-VN' | 'en-US',
  runId: number,
  rate?: number
): Promise<void> {
  const tl = lang === 'vi-VN' ? 'vi' : 'en';
  const chunks = splitTextIntoChunks(text, 155);
  for (const chunk of chunks) {
    if (runId !== ttsRunId) return;
    const q = encodeURIComponent(chunk);
    const urls = [
      `https://translate.google.com/translate_tts?ie=UTF-8&tl=${tl}&client=tw-ob&q=${q}`,
      `https://translate.googleapis.com/translate_tts?ie=UTF-8&tl=${tl}&client=gtx&q=${q}`,
    ];
    let ok = false;
    for (const url of urls) {
      if (runId !== ttsRunId) return;
      ok = await playAudioElement(url, runId, true, rate);
      if (ok) break;
    }
    if (!ok) {
      // Fallback to genuine device voice if online failed (e.g. offline)
      if (runId === ttsRunId) {
        speakViaDeviceVoice(text, lang, rate);
      }
      return;
    }
  }
}

export function stopSpeaking() {
  ttsRunId += 1;
  if (activeTtsAudio) {
    try {
      activeTtsAudio.pause();
      activeTtsAudio.src = '';
    } catch {
      // ignore
    }
    activeTtsAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}

export function speakText(
  text: string,
  lang: 'vi-VN' | 'en-US' = 'vi-VN',
  enabled = true,
  rate?: number
) {
  if (!enabled || typeof window === 'undefined') return;
  const cleaned = cleanSpeechText(text);
  if (!cleaned) return;

  stopSpeaking();
  const currentRunId = ttsRunId;
  const mode = getVoiceMode();
  const tl = lang === 'vi-VN' ? 'vi' : 'en';

  // If user explicitly chose Device voice and a genuine matching voice exists, use it
  if (mode === 'device') {
    if (speakViaDeviceVoice(cleaned, lang, rate)) return;
  }

  // Layer 1: Pre-recorded same-origin MP3 clip (instant, zero Referer/CORS blocking, 100% Vietnamese!)
  const bundledUrl = BUNDLED_AUDIO_MAP[`${tl}:${cleaned}`];
  if (bundledUrl) {
    playAudioElement(bundledUrl, currentRunId, false, rate).then((ok) => {
      if (!ok && currentRunId === ttsRunId) {
        playDynamicOnlineTts(cleaned, lang, currentRunId, rate).catch(() => {});
      }
    });
    return;
  }

  // Layer 2: Dynamic text (random math equations or custom child name)
  if (mode === 'auto' && speakViaDeviceVoice(cleaned, lang, rate)) {
    return;
  }

  playDynamicOnlineTts(cleaned, lang, currentRunId, rate).catch(() => {});
}
