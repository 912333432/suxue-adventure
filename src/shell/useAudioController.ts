import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AudioController, SpeechStep } from '../types';

const AUDIO_MUTE_STORAGE_KEY = 'suxue_audio_muted_v1';
const PREFERRED_ZH_VOICE_KEY = 'suxue_preferred_zh_voice_v1';

export interface VoiceCandidate {
  name: string;
  lang: string;
  localService?: boolean;
  voiceURI?: string;
  default?: boolean;
}

export interface ShellAudioController extends AudioController {
  voiceUnlocked: boolean;
  lastSpokenText: string;
  lastSpokenProfileId: string | null;
  availableZhVoices: SpeechSynthesisVoice[];
  preferredZhVoiceURI: string;
  activeZhVoiceName: string;
  setPreferredZhVoiceURI: (uri: string) => void;
  previewZhVoice: (uriOverride?: string) => void;
  activateVoiceCompanion: (welcomeText?: string, profileId?: string) => void;
  resetForProfile: (profileId: string, welcomeText?: string) => void;
  speakSequence: (steps: SpeechStep[]) => void;
  cancelSpeech: () => void;
}

/**
 * Strips all Emoji, pictographs, variation selectors, and decorative box/arrow
 * symbols before passing text to SpeechSynthesisUtterance so TTS engines never
 * read out literal symbol names like "包装盒", "扬声器", "直接命中", or "向右箭头",
 * while preserving math operators (+, -, ×, ÷, =) and natural punctuation pauses.
 */
export function sanitizeSpeechText(text: string): string {
  if (!text) return '';
  return text
    // Convert math unknowns and operators into crisp spoken Mandarin BEFORE stripping symbols
    .replace(/([0-9?？])\s*\+\s*([0-9?？])/g, '$1 加 $2')
    .replace(/([0-9?？])\s*[-−]\s*([0-9?？])/g, '$1 减 $2')
    .replace(/([0-9?？])\s*[×xX*]\s*([0-9?？])/g, '$1 乘 $2')
    .replace(/([0-9?？])\s*[÷/]\s*([0-9?？])/g, '$1 除以 $2')
    .replace(/([0-9?？])\s*=\s*([0-9?？])/g, '$1 等于 $2')
    .replace(/(^|(?<=[\s，。：:加减乘除等于]))[?？](?=[\s，。加减乘除等于]|$)/g, '几')
    // Turn directional arrows into a natural comma pause
    .replace(/[→←↑↓↔⇒⇐➜➡⟶]/g, '，')
    // Strip Unicode Extended Pictographic & Emoji presentation characters
    .replace(/\p{Extended_Pictographic}/gu, '')
    .replace(/\p{Emoji_Presentation}/gu, '')
    // Strip emoji skin-tone modifiers, variation selectors, ZWJ, keycap enclosing mark, flags
    .replace(/[\uFE00-\uFE0F\u200D\u20E3]/g, '')
    .replace(/[\u{1F3FB}-\u{1F3FF}\u{1F1E6}-\u{1F1FF}]/gu, '')
    // Strip misc dingbats, geometric shapes, Supplemental Symbols & Pictographs
    .replace(/[\u25A0-\u27BF\u2B00-\u2BFF]/g, '')
    .replace(/[\u{1F000}-\u{1FAFF}]/gu, '')
    // Clean up repeated punctuation and stray spaces created when an emoji sat next to a comma/space
    .replace(/，\s*([，。！？；：,.!?;:])/g, '$1')
    .replace(/[ \t]+([，。！？；：,.!?;:])/g, '$1')
    .replace(/[ \t]+/g, ' ')
    .trim();
}

function isLanguageMatch(voiceLangRaw: string, targetLang: 'zh-CN' | 'en-US'): boolean {
  const vLang = (voiceLangRaw || '').toLowerCase().replace(/_/g, '-');
  if (targetLang === 'zh-CN') {
    return vLang.startsWith('zh') || vLang.startsWith('cmn');
  }
  return vLang.startsWith('en');
}

export function classifyVoiceQuality(
  voice: VoiceCandidate
): 'neural' | 'enhanced' | 'legacy' {
  const name = voice.name || '';
  if (
    /natural|neural|xiaoxiao|xiaoshuang|xiaoyi|yunxi|xiaoyou|xiaochen|xiaohan|jenny|aria|\bana\b|晓晓|晓双|晓伊|云希/i.test(
      name
    )
  ) {
    return 'neural';
  }
  if (
    /desktop|huihui|kangkang|yaoyao|zira|david|hazel|espeak|慧慧|康康|瑶瑶/i.test(
      name
    )
  ) {
    return 'legacy';
  }
  return 'enhanced';
}

export function scoreVoice(
  voice: VoiceCandidate,
  lang: 'zh-CN' | 'en-US' = 'zh-CN'
): number {
  const name = voice.name || '';
  const vLang = (voice.lang || '').toLowerCase().replace(/_/g, '-');
  const targetLower = lang.toLowerCase();

  let score = 0;

  // Locale precision bonus (prefer Mainland Mandarin zh-CN over zh-TW / Cantonese zh-HK)
  if (vLang === targetLower) {
    score += 25;
  } else if (lang === 'zh-CN' && (vLang.includes('hk') || vLang.includes('yue'))) {
    score -= 45;
  }

  // Tier 1 (+120): Neural / Natural human-grade voices
  const isNeural =
    /natural|neural|xiaoxiao|xiaoshuang|xiaoyi|yunxi|xiaoyou|xiaochen|xiaohan|jenny|aria|\bana\b|晓晓|晓双|晓伊|云希/i.test(
      name
    );
  if (isNeural) {
    score += 120;
    if (lang === 'zh-CN') {
      if (/xiaoxiao|晓晓/i.test(name)) score += 36;
      else if (/xiaoshuang|晓双/i.test(name)) score += 35;
      else if (/xiaoyi|晓伊/i.test(name)) score += 30;
      else if (/yunxi|云希/i.test(name)) score += 26;
      else if (/xiao/i.test(name)) score += 18;
    } else {
      if (/jenny/i.test(name)) score += 36;
      else if (/\bana\b/i.test(name)) score += 35;
      else if (/aria/i.test(name)) score += 30;
    }
  }

  // Tier 2 (+70): High-quality Google / Apple / Siri / Enhanced voices
  if (
    /google\s*普通话|google\s*国语|google\s*us\s*english|google|tingting|ting-ting|meijia|samantha|premium|enhanced|siri/i.test(
      name
    )
  ) {
    score += 70;
  }

  // Cloud / online voice bonus (+30)
  if (voice.localService === false) {
    score += 30;
  }

  // Heavy penalty (-120) for legacy Windows SAPI5 / robotic offline voices
  if (
    /desktop|huihui|kangkang|yaoyao|zira|david|hazel|espeak|慧慧|康康|瑶瑶/i.test(
      name
    )
  ) {
    score -= 120;
  }

  return score;
}

/**
 * Selects the most natural, human-sounding voice for the requested language,
 * strongly prioritizing Neural/Natural voices (e.g. Edge Xiaoxiao / Xiaoshuang / Jenny)
 * and cloud voices (e.g. Google 普通话 / Apple Tingting) while relegating legacy
 * Windows SAPI5 robotic voices (Huihui / Kangkang / Yaoyao / Desktop) to last resort.
 */
export function selectBestVoice<T extends VoiceCandidate>(
  voices: readonly T[],
  lang: 'zh-CN' | 'en-US' = 'zh-CN'
): T | null {
  if (!voices || voices.length === 0) return null;

  const matching = voices.filter((v) => isLanguageMatch(v.lang, lang));
  if (matching.length === 0) return null;

  let best = matching[0];
  let bestScore = scoreVoice(best, lang);

  for (let i = 1; i < matching.length; i += 1) {
    const candidate = matching[i];
    const candidateScore = scoreVoice(candidate, lang);
    if (candidateScore > bestScore) {
      best = candidate;
      bestScore = candidateScore;
    }
  }

  return best;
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

  const [preferredZhVoiceURI, setPreferredZhVoiceURIState] = useState<string>(
    () => {
      try {
        return localStorage.getItem(PREFERRED_ZH_VOICE_KEY) ?? '';
      } catch {
        return '';
      }
    }
  );

  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>(
    () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        try {
          return window.speechSynthesis.getVoices?.() ?? [];
        } catch {
          return [];
        }
      }
      return [];
    }
  );

  const [voiceUnlocked, setVoiceUnlocked] = useState<boolean>(false);
  const [lastSpokenText, setLastSpokenText] = useState<string>('');
  const [lastSpokenProfileId, setLastSpokenProfileId] = useState<string | null>(
    null
  );
  const currentProfileIdRef = useRef<string | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Sequence cancellation token and fallback timer ref for speakSequence
  const seqTokenRef = useRef<number>(0);
  const seqTimerRef = useRef<number | null>(null);
  const activeStepOnEndRef = useRef<(() => void) | null>(null);

  const clearSeqTimer = useCallback(() => {
    if (seqTimerRef.current !== null && typeof window !== 'undefined') {
      window.clearTimeout(seqTimerRef.current);
      seqTimerRef.current = null;
    }
  }, []);

  const cancelSpeech = useCallback(() => {
    seqTokenRef.current += 1;
    clearSeqTimer();
    if (activeStepOnEndRef.current) {
      const cb = activeStepOnEndRef.current;
      activeStepOnEndRef.current = null;
      try {
        cb();
      } catch {
        // Ignore callback errors
      }
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }
    }
  }, [clearSeqTimer]);

  // Listen for asynchronous voice list loading (critical for Edge Online Natural & Chrome Google voices)
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    const synth = window.speechSynthesis;
    const syncVoices = () => {
      try {
        const list = synth.getVoices?.() ?? [];
        if (list.length > 0) {
          setAvailableVoices([...list]);
        }
      } catch {
        // Ignore
      }
    };

    syncVoices();

    if (typeof synth.addEventListener === 'function') {
      synth.addEventListener('voiceschanged', syncVoices);
      return () => {
        synth.removeEventListener('voiceschanged', syncVoices);
      };
    } else {
      const prevHandler = synth.onvoiceschanged;
      synth.onvoiceschanged = syncVoices;
      return () => {
        synth.onvoiceschanged = prevHandler;
      };
    }
  }, []);

  // Cleanup any pending sequence timer on unmount
  useEffect(() => {
    return () => {
      clearSeqTimer();
    };
  }, [clearSeqTimer]);

  const availableZhVoices = useMemo(() => {
    const zhList = availableVoices.filter((v) => isLanguageMatch(v.lang, 'zh-CN'));
    return [...zhList].sort(
      (a, b) => scoreVoice(b, 'zh-CN') - scoreVoice(a, 'zh-CN')
    );
  }, [availableVoices]);

  const setPreferredZhVoiceURI = useCallback((uri: string) => {
    setPreferredZhVoiceURIState(uri);
    try {
      if (uri) {
        localStorage.setItem(PREFERRED_ZH_VOICE_KEY, uri);
      } else {
        localStorage.removeItem(PREFERRED_ZH_VOICE_KEY);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  const resolveVoiceForUtterance = useCallback(
    (
      voices: SpeechSynthesisVoice[],
      lang: 'zh-CN' | 'en-US',
      uriOverride?: string
    ): SpeechSynthesisVoice | null => {
      if (!voices || voices.length === 0) return null;
      if (lang === 'zh-CN') {
        const wantedUri = uriOverride !== undefined ? uriOverride : preferredZhVoiceURI;
        if (wantedUri) {
          const manual = voices.find(
            (v) => v.voiceURI === wantedUri || v.name === wantedUri
          );
          if (manual) return manual;
        }
      }
      return selectBestVoice(voices, lang);
    },
    [preferredZhVoiceURI]
  );

  const activeZhVoiceName = useMemo(() => {
    const chosen = resolveVoiceForUtterance(availableVoices, 'zh-CN');
    return chosen ? chosen.name : '系统默认自然语音';
  }, [availableVoices, resolveVoiceForUtterance]);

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
      forceUnmuted = false,
      voiceUriOverride?: string
    ) => {
      if ((!forceUnmuted && muted) || !text) return;
      cancelSpeech();

      const sanitized = sanitizeSpeechText(text);
      const displayCaption = sanitized || text.trim();
      const resolvedLang = lang ?? detectDefaultLang(sanitized || text);

      setLastSpokenText(displayCaption);
      setLastSpokenProfileId(currentProfileIdRef.current);

      if (
        !sanitized ||
        typeof window === 'undefined' ||
        !('speechSynthesis' in window) ||
        typeof SpeechSynthesisUtterance === 'undefined'
      ) {
        return;
      }
      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(sanitized);
        utterance.lang = resolvedLang;
        // Gentle kid-friendly undistorted prosody: 0.9 normal, 0.82 slow/option/scaffold, pitch strictly 1.0
        utterance.rate = slow ? 0.82 : 0.9;
        utterance.pitch = 1.0;

        const liveVoices =
          window.speechSynthesis.getVoices?.() ?? availableVoices;
        const matchedVoice = resolveVoiceForUtterance(
          liveVoices.length > 0 ? liveVoices : availableVoices,
          resolvedLang,
          voiceUriOverride
        );
        if (matchedVoice) {
          try {
            utterance.voice = matchedVoice;
          } catch {
            // In headless tests where getVoices() returns plain mock objects instead of native WebIDL SpeechSynthesisVoice
            (
              utterance as unknown as {
                __selectedVoice?: SpeechSynthesisVoice;
              }
            ).__selectedVoice = matchedVoice;
          }
        }

        const myToken = seqTokenRef.current;
        seqTimerRef.current = window.setTimeout(() => {
          if (seqTokenRef.current !== myToken) return;
          try {
            window.speechSynthesis.speak(utterance);
          } catch {
            // Safe fallback
          }
        }, 60);
      } catch {
        // Safe fallback in headless environments
      }
    },
    [muted, availableVoices, resolveVoiceForUtterance, cancelSpeech]
  );

  const speak = useCallback(
    (text: string, lang?: 'zh-CN' | 'en-US', slow = false) => {
      speakInternal(text, lang, slow, false);
    },
    [speakInternal]
  );

  const speakSequence = useCallback(
    (steps: SpeechStep[]) => {
      cancelSpeech();
      if (!steps || steps.length === 0) return;

      const myToken = seqTokenRef.current;
      const canUseTts =
        !muted &&
        typeof window !== 'undefined' &&
        'speechSynthesis' in window &&
        typeof SpeechSynthesisUtterance !== 'undefined';

      const STEP_GAP_MS = 320;

      const runStep = (idx: number) => {
        if (seqTokenRef.current !== myToken) return;
        if (idx >= steps.length) {
          activeStepOnEndRef.current = null;
          return;
        }

        const step = steps[idx];
        const sanitized = sanitizeSpeechText(step.text);
        const displayCaption = sanitized || step.text.trim();
        const resolvedLang = step.lang ?? detectDefaultLang(sanitized || step.text);

        if (displayCaption && !muted) {
          setLastSpokenText(displayCaption);
          setLastSpokenProfileId(currentProfileIdRef.current);
        }

        let finished = false;
        const finishStep = () => {
          if (finished || seqTokenRef.current !== myToken) return;
          finished = true;
          clearSeqTimer();
          activeStepOnEndRef.current = null;
          try {
            step.onEnd?.();
          } catch {
            // Ignore callback errors
          }
          if (seqTokenRef.current === myToken) {
            if (canUseTts && idx + 1 < steps.length) {
              // Brief breathing pause prevents mobile TTS engines from clipping end of prompt or eating start of A/B/C/D options
              seqTimerRef.current = window.setTimeout(() => {
                if (seqTokenRef.current === myToken) {
                  runStep(idx + 1);
                }
              }, STEP_GAP_MS);
            } else {
              runStep(idx + 1);
            }
          }
        };

        activeStepOnEndRef.current = () => {
          try {
            step.onEnd?.();
          } catch {
            // Ignore callback errors
          }
        };

        try {
          step.onStart?.();
        } catch {
          // Ignore callback errors
        }

        if (!canUseTts || !sanitized) {
          // When muted or TTS unavailable, still pace through onStart/onEnd so option highlights run cleanly
          seqTimerRef.current = window.setTimeout(finishStep, 850);
          return;
        }

        // Generous timeout safety net so slow mobile/cloud TTS NEVER cuts off prompts mid-sentence
        const timeoutMs = Math.max(5500, sanitized.length * 520 + 3000);
        seqTimerRef.current = window.setTimeout(finishStep, timeoutMs);

        try {
          const utterance = new SpeechSynthesisUtterance(sanitized);
          utterance.lang = resolvedLang;
          utterance.rate = step.slow ? 0.82 : 0.9;
          utterance.pitch = 1.0;

          const liveVoices =
            window.speechSynthesis.getVoices?.() ?? availableVoices;
          const matchedVoice = resolveVoiceForUtterance(
            liveVoices.length > 0 ? liveVoices : availableVoices,
            resolvedLang
          );
          if (matchedVoice) {
            try {
              utterance.voice = matchedVoice;
            } catch {
              (
                utterance as unknown as {
                  __selectedVoice?: SpeechSynthesisVoice;
                }
              ).__selectedVoice = matchedVoice;
            }
          }

          utterance.onend = () => finishStep();
          utterance.onerror = () => finishStep();

          window.speechSynthesis.speak(utterance);
        } catch {
          // Fallback timer will advance cleanly
        }
      };

      if (canUseTts) {
        // Short settle delay after cancel() avoids mobile Chromium/WebKit bug dropping or truncating the first utterance
        seqTimerRef.current = window.setTimeout(() => {
          if (seqTokenRef.current === myToken) {
            runStep(0);
          }
        }, 70);
      } else {
        runStep(0);
      }
    },
    [muted, availableVoices, resolveVoiceForUtterance, cancelSpeech, clearSeqTimer]
  );

  const previewZhVoice = useCallback(
    (uriOverride?: string) => {
      if (muted) {
        setMuted(false);
        try {
          localStorage.setItem(AUDIO_MUTE_STORAGE_KEY, 'false');
        } catch {
          // Ignore
        }
      }
      setVoiceUnlocked(true);
      speakInternal(
        '小朋友你好！欢迎来到苏学奇遇记，我们一起开心探索江苏十三城吧！',
        'zh-CN',
        false,
        true,
        uriOverride
      );
    },
    [muted, speakInternal]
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

        // Soft pure-sine wooden marimba overtones (low gain 0.04~0.058, zero harsh triangle buzz)
        const playSineMarimba = (
          freq: number,
          startOffset: number,
          duration: number,
          peakGain = 0.048
        ) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + startOffset);
          gain.gain.setValueAtTime(0.0001, now + startOffset);
          gain.gain.exponentialRampToValueAtTime(
            peakGain,
            now + startOffset + 0.016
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
            playSineMarimba(587.33, 0, 0.075, 0.042);
            playSineMarimba(880.0, 0.02, 0.055, 0.022);
            break;
          case 'hint':
            playSineMarimba(440.0, 0, 0.17, 0.045);
            playSineMarimba(587.33, 0.11, 0.24, 0.048);
            break;
          case 'success':
            playSineMarimba(523.25, 0, 0.13, 0.046);
            playSineMarimba(659.25, 0.08, 0.15, 0.05);
            playSineMarimba(783.99, 0.16, 0.24, 0.055);
            break;
          case 'unlock':
            playSineMarimba(523.25, 0, 0.12, 0.044);
            playSineMarimba(659.25, 0.08, 0.12, 0.048);
            playSineMarimba(783.99, 0.16, 0.14, 0.052);
            playSineMarimba(1046.5, 0.25, 0.3, 0.056);
            break;
          case 'fanfare':
            playSineMarimba(523.25, 0, 0.12, 0.046);
            playSineMarimba(698.46, 0.1, 0.13, 0.05);
            playSineMarimba(880.0, 0.2, 0.15, 0.054);
            playSineMarimba(1046.5, 0.31, 0.36, 0.058);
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
      if (next) {
        cancelSpeech();
      }
      return next;
    });
  }, [cancelSpeech]);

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
      cancelSpeech();
      if (voiceUnlocked && !muted && welcomeText) {
        speakInternal(welcomeText, 'zh-CN', false, false);
      } else {
        setLastSpokenText('');
      }
    },
    [voiceUnlocked, muted, speakInternal, cancelSpeech]
  );

  return useMemo(
    () => ({
      muted,
      toggleMute,
      speak,
      speakSequence,
      cancelSpeech,
      playSfx,
      voiceUnlocked,
      lastSpokenText,
      lastSpokenProfileId,
      availableZhVoices,
      preferredZhVoiceURI,
      activeZhVoiceName,
      setPreferredZhVoiceURI,
      previewZhVoice,
      activateVoiceCompanion,
      resetForProfile,
    }),
    [
      muted,
      toggleMute,
      speak,
      speakSequence,
      cancelSpeech,
      playSfx,
      voiceUnlocked,
      lastSpokenText,
      lastSpokenProfileId,
      availableZhVoices,
      preferredZhVoiceURI,
      activeZhVoiceName,
      setPreferredZhVoiceURI,
      previewZhVoice,
      activateVoiceCompanion,
      resetForProfile,
    ]
  );
}
