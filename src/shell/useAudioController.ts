import { useCallback, useMemo, useRef, useState } from 'react';
import { AudioController } from '../types';

const AUDIO_MUTE_STORAGE_KEY = 'suxue_audio_muted_v1';

export interface ShellAudioController extends AudioController {
  voiceUnlocked: boolean;
  lastSpokenText: string;
  lastSpokenProfileId: string | null;
  activateVoiceCompanion: (welcomeText?: string, profileId?: string) => void;
  resetForProfile: (profileId: string, welcomeText?: string) => void;
}

function detectDefaultLang(text: string): 'zh-CN' | 'en-US' {
  const trimmed = text.trim();
  if (trimmed && /^[A-Za-z0-9\s.,!?'":;()-]+$/.test(trimmed)) {
    return 'en-US';
  }
  return 'zh-CN';
}

export function useAudioController(): ShellAudioController {
  const [muted, setMuted] = useState<boolean>(() => {
    try {
      return localStorage.getItem(AUDIO_MUTE_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [voiceUnlocked, setVoiceUnlocked] = useState<boolean>(false);
  const [lastSpokenText, setLastSpokenText] = useState<string>('');
  const [lastSpokenProfileId, setLastSpokenProfileId] = useState<string | null>(
    null
  );
  const currentProfileIdRef = useRef<string | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const getAudioContext = useCallback((): AudioContext | null => {
    if (typeof window === 'undefined') return null;
    try {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!Ctx) return null;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new Ctx();
      }
      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume().catch(() => {});
      }
      return audioCtxRef.current;
    } catch {
      return null;
    }
  }, []);

  const speakInternal = useCallback(
    (
      text: string,
      lang?: 'zh-CN' | 'en-US',
      slow = false,
      forceUnmuted = false
    ) => {
      if ((!forceUnmuted && muted) || !text) return;
      const resolvedLang = lang ?? detectDefaultLang(text);
      setLastSpokenText(text);
      setLastSpokenProfileId(currentProfileIdRef.current);

      if (
        typeof window === 'undefined' ||
        !('speechSynthesis' in window) ||
        typeof SpeechSynthesisUtterance === 'undefined'
      ) {
        return;
      }
      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = resolvedLang;
        // Kid-friendly clear rate: 0.92 normal, 0.82 slow scaffold hint
        utterance.rate = slow ? 0.82 : resolvedLang === 'en-US' ? 0.9 : 0.92;
        utterance.pitch = 1.05;

        const voices = window.speechSynthesis.getVoices?.() ?? [];
        if (voices.length > 0) {
          const langPrefix = resolvedLang.toLowerCase().split('-')[0];
          const matchedVoice =
            voices.find((v) => v.lang.toLowerCase() === resolvedLang.toLowerCase()) ||
            voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix));
          if (matchedVoice) {
            utterance.voice = matchedVoice;
          }
        }

        window.speechSynthesis.speak(utterance);
      } catch {
        // Safe fallback in headless environments
      }
    },
    [muted]
  );

  const speak = useCallback(
    (text: string, lang?: 'zh-CN' | 'en-US', slow = false) => {
      speakInternal(text, lang, slow, false);
    },
    [speakInternal]
  );

  const playSfxInternal = useCallback(
    (
      kind: 'tap' | 'success' | 'hint' | 'unlock' | 'fanfare',
      forceUnmuted = false
    ) => {
      if (!forceUnmuted && muted) return;
      const ctx = getAudioContext();
      if (!ctx) return;

      try {
        const now = ctx.currentTime;

        const playTone = (
          freq: number,
          startOffset: number,
          duration: number,
          type: OscillatorType = 'sine',
          peakGain = 0.09
        ) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = type;
          osc.frequency.setValueAtTime(freq, now + startOffset);
          gain.gain.setValueAtTime(0.0001, now + startOffset);
          gain.gain.exponentialRampToValueAtTime(
            peakGain,
            now + startOffset + 0.015
          );
          gain.gain.exponentialRampToValueAtTime(
            0.0001,
            now + startOffset + duration
          );
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + startOffset);
          osc.stop(now + startOffset + duration + 0.02);
        };

        switch (kind) {
          case 'tap':
            playTone(540, 0, 0.07, 'sine', 0.07);
            playTone(720, 0.03, 0.06, 'sine', 0.05);
            break;
          case 'hint':
            playTone(392.0, 0, 0.16, 'sine', 0.08);
            playTone(523.25, 0.12, 0.24, 'triangle', 0.08);
            break;
          case 'success':
            playTone(523.25, 0, 0.12, 'triangle', 0.09);
            playTone(659.25, 0.08, 0.14, 'triangle', 0.09);
            playTone(783.99, 0.16, 0.22, 'triangle', 0.1);
            break;
          case 'unlock':
            playTone(523.25, 0, 0.11, 'triangle', 0.08);
            playTone(659.25, 0.08, 0.11, 'triangle', 0.08);
            playTone(783.99, 0.16, 0.12, 'triangle', 0.09);
            playTone(1046.5, 0.25, 0.3, 'sine', 0.11);
            break;
          case 'fanfare':
            playTone(523.25, 0, 0.12, 'triangle', 0.09);
            playTone(698.46, 0.1, 0.12, 'triangle', 0.09);
            playTone(880.0, 0.2, 0.14, 'triangle', 0.1);
            playTone(1046.5, 0.32, 0.38, 'triangle', 0.12);
            break;
        }
      } catch {
        // Ignore Web Audio errors when autoplay blocked
      }
    },
    [muted, getAudioContext]
  );

  const playSfx = useCallback(
    (kind: 'tap' | 'success' | 'hint' | 'unlock' | 'fanfare') => {
      playSfxInternal(kind, false);
    },
    [playSfxInternal]
  );

  const toggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(AUDIO_MUTE_STORAGE_KEY, String(next));
      } catch {
        // Ignore
      }
      if (next && typeof window !== 'undefined' && 'speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // Ignore
        }
      }
      return next;
    });
  }, []);

  const activateVoiceCompanion = useCallback(
    (
      welcomeText = '欢迎来到江苏超级工程车战队！点闪光的大卡片开始施工吧！',
      profileId?: string
    ) => {
      if (profileId) {
        currentProfileIdRef.current = profileId;
      }
      setVoiceUnlocked(true);
      if (muted) {
        setMuted(false);
        try {
          localStorage.setItem(AUDIO_MUTE_STORAGE_KEY, 'false');
        } catch {
          // Ignore
        }
      }
      getAudioContext();
      playSfxInternal('fanfare', true);
      speakInternal(welcomeText, 'zh-CN', false, true);
    },
    [muted, getAudioContext, playSfxInternal, speakInternal]
  );

  const resetForProfile = useCallback(
    (profileId: string, welcomeText?: string) => {
      currentProfileIdRef.current = profileId;
      setLastSpokenProfileId(profileId);
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // Ignore
        }
      }
      if (voiceUnlocked && !muted && welcomeText) {
        speakInternal(welcomeText, 'zh-CN', false, false);
      } else {
        setLastSpokenText('');
      }
    },
    [voiceUnlocked, muted, speakInternal]
  );

  return useMemo(
    () => ({
      muted,
      toggleMute,
      speak,
      playSfx,
      voiceUnlocked,
      lastSpokenText,
      lastSpokenProfileId,
      activateVoiceCompanion,
      resetForProfile,
    }),
    [
      muted,
      toggleMute,
      speak,
      playSfx,
      voiceUnlocked,
      lastSpokenText,
      lastSpokenProfileId,
      activateVoiceCompanion,
      resetForProfile,
    ]
  );
}
