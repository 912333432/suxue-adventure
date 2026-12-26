import React, { useState } from 'react';
import { AudioController, ChildProfile } from '../../types';
import {
  getVehicleById,
  VEHICLE_EXTRAS,
  VEHICLES_CATALOG,
} from './catalog';
import { VehicleAnimState, VehicleSvg } from './VehicleSvg';

export interface GarageModalProps {
  profile: ChildProfile;
  audio: AudioController;
  paintMap: Record<string, number>;
  onChangePaint: (vehicleId: string, colorIndex: number) => void;
  onUnlockVehicle: (vehicleId: string) => void;
  onSelectVehicle: (vehicleId: string) => void;
  onClose: () => void;
}

export const GarageModal: React.FC<GarageModalProps> = ({
  profile,
  audio,
  paintMap,
  onChangePaint,
  onUnlockVehicle,
  onSelectVehicle,
  onClose,
}) => {
  const [previewId, setPreviewId] = useState<string>(
    profile.selectedVehicle || 'excavator'
  );
  const [animState, setAnimState] = useState<VehicleAnimState>('idle');
  const [justUnlockedId, setJustUnlockedId] = useState<string | null>(null);

  const previewVehicle = getVehicleById(previewId);
  const previewExtras = VEHICLE_EXTRAS[previewVehicle.id] ?? VEHICLE_EXTRAS.excavator;
  const activePaintIdx =
    (paintMap[previewVehicle.id] ?? 0) % previewVehicle.colors.length;
  const activeColor = previewVehicle.colors[activePaintIdx];

  const isPreviewUnlocked = profile.unlockedVehicles.includes(previewVehicle.id);
  const isPreviewSelected = profile.selectedVehicle === previewVehicle.id;
  const canUnlockPreview =
    !isPreviewUnlocked && profile.stars >= previewVehicle.unlockStars;

  const triggerDemoAction = (speakText?: string) => {
    setAnimState('action');
    audio.playSfx('tap');
    audio.speak(speakText ?? previewVehicle.slogan, 'zh-CN');
    window.setTimeout(() => {
      setAnimState('idle');
    }, 1700);
  };

  const handleUnlockAndSelect = (vehicleId: string) => {
    const veh = getVehicleById(vehicleId);
    setPreviewId(vehicleId);
    onUnlockVehicle(vehicleId);
    onSelectVehicle(vehicleId);
    setJustUnlockedId(vehicleId);
    setAnimState('celebrate');
    audio.playSfx('unlock');
    audio.speak(`太棒啦！成功解锁${veh.name}！${veh.slogan}`, 'zh-CN');
    window.setTimeout(() => {
      setAnimState('idle');
    }, 2200);
  };

  const handleSelectActive = (vehicleId: string) => {
    const veh = getVehicleById(vehicleId);
    setPreviewId(vehicleId);
    onSelectVehicle(vehicleId);
    setAnimState('action');
    audio.playSfx('success');
    audio.speak(`${veh.name}准备出战！`, 'zh-CN');
    window.setTimeout(() => {
      setAnimState('idle');
    }, 1600);
  };

  const handlePickColor = (idx: number) => {
    onChangePaint(previewVehicle.id, idx);
    const cName = previewExtras.colorNames[idx] ?? '炫酷新涂装';
    setAnimState('action');
    audio.playSfx('tap');
    audio.speak(`哇！换上了${cName}，真神气！`, 'zh-CN');
    window.setTimeout(() => {
      setAnimState('idle');
    }, 1400);
  };

  return (
    <div className="vw-garage" data-testid="vehicle-garage-view">
      {/* Top Garage Header */}
      <header className="vw-garage__topbar">
        <button
          type="button"
          className="vw-btn-back"
          onClick={() => {
            audio.playSfx('tap');
            onClose();
          }}
        >
          <span>⬅️</span>
          <span>回工地</span>
        </button>

        <div className="vw-garage__heading">
          <span className="vw-garage__heading-icon">🏠</span>
          <span>我的工程车库</span>
        </div>

        <div className="vw-star-pill" aria-label={`当前星星 ${profile.stars}`}>
          <span>⭐</span>
          <span>{profile.stars}</span>
        </div>
      </header>

      {/* Big Interactive SVG Showcase Stage */}
      <section className="vw-garage__showcase">
        {justUnlockedId === previewVehicle.id && (
          <div className="vw-garage__unlock-toast">
            🎉 新车入库！已自动设为出战座驾！
          </div>
        )}

        <div className="vw-garage__stage-top">
          <div>
            <span className="vw-garage__role-tag">{previewExtras.badgeEmoji} {previewVehicle.role}</span>
            <h2 className="vw-garage__veh-name">{previewVehicle.name}</h2>
          </div>
          <button
            type="button"
            className="vw-garage__horn-btn"
            onClick={() => triggerDemoAction()}
          >
            <span>🔊</span>
            <span>{previewExtras.actionLabel}</span>
          </button>
        </div>

        <div
          className="vw-garage__svg-box"
          role="button"
          tabIndex={0}
          onClick={() => triggerDemoAction()}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') triggerDemoAction();
          }}
          aria-label={`点击体验${previewVehicle.name}动作`}
        >
          <VehicleSvg
            vehicleId={previewVehicle.id}
            primaryColor={activeColor}
            animState={animState}
          />
          <span className="vw-garage__tap-tip">👆 点车身看机械动作</span>
        </div>

        <p className="vw-garage__slogan">“{previewVehicle.slogan}”</p>

        {/* Paint Color Swatches */}
        <div className="vw-garage__paints">
          <div className="vw-garage__paints-label">🎨 切换车身涂装：</div>
          <div className="vw-garage__paint-row">
            {previewVehicle.colors.map((hex, idx) => {
              const selected = idx === activePaintIdx;
              const colorLabel = previewExtras.colorNames[idx] ?? `涂装 ${idx + 1}`;
              return (
                <button
                  key={hex}
                  type="button"
                  className={`vw-paint-btn ${selected ? 'vw-paint-btn--active' : ''}`}
                  onClick={() => handlePickColor(idx)}
                  aria-pressed={selected}
                >
                  <span
                    className="vw-paint-btn__swatch"
                    style={{ backgroundColor: hex }}
                  />
                  <span className="vw-paint-btn__name">{colorLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Primary Unlock / Deploy CTA */}
        <div className="vw-garage__cta-wrap">
          {isPreviewUnlocked ? (
            isPreviewSelected ? (
              <button
                type="button"
                className="vw-garage__cta vw-garage__cta--current"
                onClick={() => {
                  audio.playSfx('tap');
                  onClose();
                }}
              >
                <span>✅ 当前主力座驾 · 开回工地出发！</span>
              </button>
            ) : (
              <button
                type="button"
                className="vw-garage__cta vw-garage__cta--deploy vw-glow-green"
                onClick={() => handleSelectActive(previewVehicle.id)}
              >
                <span>🚜 派【{previewVehicle.name}】出战！</span>
                <span className="vw-hand-inline">👆</span>
              </button>
            )
          ) : canUnlockPreview ? (
            <button
              type="button"
              className="vw-garage__cta vw-garage__cta--unlock vw-glow-gold"
              onClick={() => handleUnlockAndSelect(previewVehicle.id)}
            >
              <span>⭐ 星星够啦！免费提新车 ({previewVehicle.unlockStars}⭐)</span>
              <span className="vw-hand-inline">👆</span>
            </button>
          ) : (
            <button
              type="button"
              className="vw-garage__cta vw-garage__cta--locked"
              onClick={() => {
                const diff = previewVehicle.unlockStars - profile.stars;
                audio.playSfx('hint');
                audio.speak(
                  `再得 ${diff} 颗星星，就能解锁${previewVehicle.name}啦，加油去工地闯关吧！`,
                  'zh-CN'
                );
              }}
            >
              <span>
                🔒 需 {previewVehicle.unlockStars} ⭐ 解锁（还差{' '}
                {Math.max(1, previewVehicle.unlockStars - profile.stars)} ⭐）
              </span>
            </button>
          )}
        </div>
      </section>

      {/* All 7 Engineering Vehicles Fleet Grid */}
      <section className="vw-garage__fleet">
        <div className="vw-garage__fleet-header">
          <span>🚜 江苏超级工程车全战队（已解锁 {profile.unlockedVehicles.length}/7）</span>
        </div>

        <div className="vw-garage__grid">
          {VEHICLES_CATALOG.map((veh) => {
            const unlocked = profile.unlockedVehicles.includes(veh.id);
            const selected = profile.selectedVehicle === veh.id;
            const previewing = previewVehicle.id === veh.id;
            const canUnlock = !unlocked && profile.stars >= veh.unlockStars;
            const pIdx = (paintMap[veh.id] ?? 0) % veh.colors.length;
            const vColor = veh.colors[pIdx];

            return (
              <div
                key={veh.id}
                className={`vw-fleet-card ${
                  previewing ? 'vw-fleet-card--previewing' : ''
                } ${!unlocked && !canUnlock ? 'vw-fleet-card--locked' : ''} ${
                  canUnlock ? 'vw-glow-gold' : ''
                }`}
              >
                <button
                  type="button"
                  className="vw-fleet-card__preview-hit"
                  onClick={() => {
                    setPreviewId(veh.id);
                    audio.playSfx('tap');
                    audio.speak(`${veh.name}，${veh.role}`, 'zh-CN');
                  }}
                >
                  <div className="vw-fleet-card__svg">
                    <VehicleSvg
                      vehicleId={veh.id}
                      primaryColor={vColor}
                      animState={selected ? 'idle' : 'idle'}
                      compact
                    />
                  </div>
                  <div className="vw-fleet-card__name">{veh.name}</div>
                  <div className="vw-fleet-card__role">{veh.role}</div>
                </button>

                {unlocked ? (
                  <button
                    type="button"
                    className={`vw-fleet-card__action ${
                      selected
                        ? 'vw-fleet-card__action--selected'
                        : 'vw-fleet-card__action--deploy'
                    }`}
                    onClick={() => {
                      if (selected) {
                        setPreviewId(veh.id);
                        triggerDemoAction(veh.slogan);
                      } else {
                        handleSelectActive(veh.id);
                      }
                    }}
                  >
                    {selected ? '✅ 出战中' : '🚜 派它出战'}
                  </button>
                ) : canUnlock ? (
                  <button
                    type="button"
                    className="vw-fleet-card__action vw-fleet-card__action--unlock"
                    onClick={() => handleUnlockAndSelect(veh.id)}
                  >
                    <span>⭐ 解锁新车</span>
                    <span className="vw-hand-mini">👆</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    className="vw-fleet-card__action vw-fleet-card__action--locked"
                    onClick={() => {
                      setPreviewId(veh.id);
                      const diff = veh.unlockStars - profile.stars;
                      audio.playSfx('hint');
                      audio.speak(
                        `${veh.name}需要 ${veh.unlockStars} 颗星，还差 ${diff} 颗星哦！`,
                        'zh-CN'
                      );
                    }}
                  >
                    🔒 {veh.unlockStars}⭐ 解锁
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
