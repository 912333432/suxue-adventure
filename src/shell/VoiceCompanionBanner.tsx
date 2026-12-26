import React from 'react';
import { GradeId, GRADE_META, isVehicleGrade } from '../types';
import { ShellAudioController } from './useAudioController';

interface VoiceCompanionBannerProps {
  profileId: string;
  grade: GradeId;
  nickname: string;
  audio: ShellAudioController;
}

export const VoiceCompanionBanner: React.FC<VoiceCompanionBannerProps> = ({
  profileId,
  grade,
  nickname,
  audio,
}) => {
  if (!isVehicleGrade(grade)) {
    return null;
  }

  const needsActivation = !audio.voiceUnlocked || audio.muted;
  const currentProfileSpoken =
    audio.lastSpokenProfileId === profileId ? audio.lastSpokenText : '';

  const handleActivate = () => {
    audio.activateVoiceCompanion(
      `${nickname}小朋友你好！欢迎来到江苏超级工程车战队，我们现在是${GRADE_META[grade].label}工地！点下面闪光的大卡片，听大喇叭一起出发施工吧！`,
      profileId
    );
  };

  if (!needsActivation) {
    return (
      <div className="voice-companion-active-bar" role="status" aria-live="polite">
        <button
          type="button"
          id="btn-replay-voice-guide"
          className="voice-companion-mini-btn"
          onClick={handleActivate}
        >
          <span className="voice-wave-dot" aria-hidden="true">
            🔊
          </span>
          <span className="voice-mini-text">
            {currentProfileSpoken
              ? `工程车伴读中：${currentProfileSpoken}`
              : `${nickname}专属语音伴读已开启 · 点我听欢迎引导`}
          </span>
        </button>
      </div>
    );
  }

  return (
    <div className="voice-unlock-banner">
      <button
        type="button"
        id="btn-activate-voice-companion"
        className="voice-unlock-cta"
        onClick={handleActivate}
      >
        <span className="voice-speaker-anim" aria-hidden="true">
          <svg
            width="32"
            height="32"
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="18" cy="18" r="17" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
            <path
              d="M10 15H14L20 10V26L14 21H10V15Z"
              fill="#D97706"
            />
            <path
              d="M23.5 13.5C25 15 25.8 16.5 25.8 18C25.8 19.5 25 21 23.5 22.5"
              stroke="#EA580C"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M26.5 10.5C29 13 30 15.5 30 18C30 20.5 29 23 26.5 25.5"
              stroke="#F97316"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        </span>
        <span className="voice-unlock-label">
          <span className="voice-unlock-main">🔊 点我开启工程车语音伴读</span>
          <span className="voice-unlock-sub">不识字也能听口令玩 · 点一下大喇叭开始</span>
        </span>
        <span className="voice-finger-bounce" aria-hidden="true">
          👆
        </span>
      </button>
    </div>
  );
};
