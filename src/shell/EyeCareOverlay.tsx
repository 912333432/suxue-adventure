import React from 'react';
import { AudioController, GradeId, GRADE_META, isVehicleGrade } from '../types';

interface EyeCareOverlayProps {
  open: boolean;
  grade: GradeId;
  nickname: string;
  audio: AudioController;
  onDismiss: () => void;
}

export const EyeCareOverlay: React.FC<EyeCareOverlayProps> = ({
  open,
  grade,
  nickname,
  audio,
  onDismiss,
}) => {
  if (!open) return null;

  const vehicleTheme = isVehicleGrade(grade);

  const handleClose = () => {
    audio.playSfx('tap');
    onDismiss();
  };

  const handleReplayTip = () => {
    audio.playSfx('tap');
    if (vehicleTheme) {
      audio.speak(
        `${nickname}小朋友，大力神工程车要加油休息一下啦！轻轻眨眨眼十下，喝一口温水，看看窗外的绿树吧！`,
        'zh-CN'
      );
    } else {
      audio.speak(
        `${nickname}同学，江海少年团提醒你：连续探索十五分钟啦，请向六米外的远方眺望二十秒，放松眼睛再继续出发！`,
        'zh-CN'
      );
    }
  };

  return (
    <div
      id="eyecare-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="eyecare-title"
      className={`shell-overlay eyecare-backdrop ${
        vehicleTheme ? 'eyecare-vehicle' : 'eyecare-hero'
      }`}
    >
      <div className="eyecare-card">
        <div className="eyecare-badge">
          {vehicleTheme
            ? '🌿 15分钟温柔护眼 · 工程车加油站'
            : '🌿 15分钟温柔护眼 · 江海少年团驿站'}
        </div>

        <div className="eyecare-art" aria-hidden="true">
          {vehicleTheme ? (
            <svg
              viewBox="0 0 220 130"
              className="eyecare-svg"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect x="8" y="10" width="204" height="110" rx="22" fill="#ECFDF5" />
              <circle cx="176" cy="36" r="16" fill="#FDE68A" />
              <path
                d="M16 102 Q70 90 120 100 T204 98 L204 120 L16 120 Z"
                fill="#A7F3D0"
              />
              {/* Refueling water station */}
              <rect x="28" y="54" width="26" height="44" rx="6" fill="#10B981" />
              <rect x="33" y="60" width="16" height="12" rx="3" fill="#D1FAE5" />
              <path
                d="M54 72 C68 72, 68 84, 80 80"
                stroke="#059669"
                strokeWidth="4"
                strokeLinecap="round"
              />
              {/* Cute blinking excavator */}
              <rect x="80" y="62" width="64" height="32" rx="10" fill="#F59E0B" />
              <rect x="96" y="44" width="36" height="24" rx="8" fill="#FBBF24" />
              <rect x="102" y="49" width="22" height="13" rx="4" fill="#E0F2FE" />
              {/* Smiling blinking eye */}
              <path
                d="M108 56 Q113 52 118 56"
                stroke="#1E293B"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              {/* Excavator resting arm */}
              <path
                d="M142 68 L166 52 L182 68"
                stroke="#D97706"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M176 68 L190 66 L186 78 Z" fill="#92400E" />
              {/* Tracks */}
              <rect x="78" y="92" width="70" height="14" rx="7" fill="#334155" />
              <circle cx="90" cy="99" r="4" fill="#94A3B8" />
              <circle cx="113" cy="99" r="4" fill="#94A3B8" />
              <circle cx="136" cy="99" r="4" fill="#94A3B8" />
              {/* Water drop */}
              <path
                d="M156 32 C156 32 163 40 163 44 A7 7 0 1 1 149 44 C149 40 156 32 156 32 Z"
                fill="#38BDF8"
              />
            </svg>
          ) : (
            <svg
              viewBox="0 0 220 130"
              className="eyecare-svg"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect x="8" y="10" width="204" height="110" rx="22" fill="#E6F7F2" />
              {/* Distant Jiangnan hills for 6m far-gazing */}
              <path
                d="M12 88 Q58 52 108 78 T208 68 L208 118 L12 118 Z"
                fill="#99F6E4"
              />
              <path
                d="M12 98 Q82 74 142 92 T208 86 L208 118 L12 118 Z"
                fill="#5EEAD4"
              />
              {/* Jiangnan Pagoda silhouette on distant peak */}
              <path d="M164 42 L172 52 L156 52 Z" fill="#0F766E" />
              <rect x="160" y="52" width="8" height="16" fill="#115E59" />
              <path d="M154 58 L174 58" stroke="#0F766E" strokeWidth="2.5" />
              {/* 20-20-20 horizon rings */}
              <circle
                cx="74"
                cy="48"
                r="20"
                stroke="#0D9488"
                strokeWidth="2"
                strokeDasharray="4 4"
              />
              <circle cx="74" cy="48" r="8" fill="#14B8A6" fillOpacity="0.25" />
              <text
                x="74"
                y="52"
                textAnchor="middle"
                fill="#0F766E"
                fontSize="11"
                fontWeight="700"
              >
                6m+
              </text>
            </svg>
          )}
        </div>

        <h2 id="eyecare-title" className="eyecare-title">
          {vehicleTheme
            ? '工程车加油眨眼喝水提示'
            : '江海少年团远眺护眼提示'}
        </h2>

        <p className="eyecare-desc">
          {vehicleTheme
            ? `${nickname}小队长（${GRADE_META[grade].shortLabel}），工程车已经连续工作 15 分钟啦！给小眼睛加满能量：眨眨眼 10 下、喝一口温水、看看远处的绿树吧～`
            : `${nickname}探险家（${GRADE_META[grade].shortLabel}），你已连续专注闯关 15 分钟！请抬头向 6 米外远眺 20 秒、眨眼放松睫状肌、喝口温水，随时准备再出发！`}
        </p>

        <div className="eyecare-tips-row">
          <span className="eyecare-pill">👀 轻眨双眼 10 次</span>
          <span className="eyecare-pill">🌲 远眺绿植 20 秒</span>
          <span className="eyecare-pill">💧 喝口温水润润嗓</span>
        </div>

        <div className="eyecare-actions">
          <button
            type="button"
            id="btn-eyecare-voice"
            className="shell-btn shell-btn-secondary"
            onClick={handleReplayTip}
          >
            🔊 听护眼口令
          </button>
          <button
            type="button"
            id="btn-eyecare-continue"
            className="shell-btn shell-btn-primary eyecare-continue-btn"
            onClick={handleClose}
          >
            眨眨眼，继续出发！
          </button>
        </div>
        <p className="eyecare-subnote">温柔提醒 · 绝不强制锁屏，休息好随时继续</p>
      </div>
    </div>
  );
};
