import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  GRADE_META,
  GradeId,
  isVehicleGrade,
  JiangsuCityId,
  SubjectId,
  SUBJECT_META,
  WorldProps,
} from '../../types';
import {
  FALLBACK_JIANGSU_SITES,
  getVehicleById,
  SUBJECT_SITE_CARDS,
  VEHICLE_EXTRAS,
  VEHICLES_CATALOG,
} from './catalog';
import { GarageModal } from './GarageModal';
import { MissionQueueEntry, MissionStage } from './MissionStage';
import { VehicleAnimState, VehicleSvg } from './VehicleSvg';
import './vehicles.css';

const PAINT_STORAGE_PREFIX = 'suxue_vehicle_paints_';

const FEATURED_SITE_IDS: JiangsuCityId[] = [
  'nanjing',
  'yangzhou',
  'suzhou',
  'lianyungang',
  'xuzhou',
  'wuxi',
  'nantong',
  'changzhou',
  'huaian',
  'yancheng',
  'zhenjiang',
  'taizhou',
  'suqian',
];

const K2_GRADES: GradeId[] = ['k1', 'k3', 'g1', 'g2'];
const SUBJECT_ORDER: SubjectId[] = ['math', 'chinese', 'english', 'jiangsu'];

function loadPaintMap(profileId: string): Record<string, number> {
  try {
    const raw = localStorage.getItem(`${PAINT_STORAGE_PREFIX}${profileId}`);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        return parsed as Record<string, number>;
      }
    }
  } catch {
    // Ignore storage read errors
  }
  return {};
}

function savePaintMap(profileId: string, map: Record<string, number>): void {
  try {
    localStorage.setItem(
      `${PAINT_STORAGE_PREFIX}${profileId}`,
      JSON.stringify(map)
    );
  } catch {
    // Ignore storage quota errors
  }
}

const BATCH_SIZE = 6;

export const VehicleWorld: React.FC<WorldProps> = ({
  profile,
  grade,
  questions,
  cities,
  audio,
  onGradeChange,
  onCompleteQuestion,
  onUnlockVehicle,
  onSelectVehicle,
  onUnlockCity,
  onGenerateQuestions,
}) => {
  const [activeView, setActiveView] = useState<'home' | 'mission' | 'garage'>(
    'home'
  );
  const [activeSubject, setActiveSubject] = useState<SubjectId | null>(null);
  const [batchRound, setBatchRound] = useState<number>(0);
  const [missionEntries, setMissionEntries] = useState<MissionQueueEntry[]>([]);
  const [missionTitle, setMissionTitle] = useState<string>('');
  const [siteIdx, setSiteIdx] = useState<number>(0);
  const [heroAnim, setHeroAnim] = useState<VehicleAnimState>('idle');
  const [showSloganBubble, setShowSloganBubble] = useState<boolean>(false);
  const [paintMap, setPaintMap] = useState<Record<string, number>>(() =>
    loadPaintMap(profile.id)
  );

  const worldRootRef = useRef<HTMLDivElement | null>(null);

  // Reload isolated paint preferences & reset to clean home when child profile or grade changes
  useEffect(() => {
    setPaintMap(loadPaintMap(profile.id));
    setActiveView('home');
    setActiveSubject(null);
    setBatchRound(0);
    setShowSloganBubble(false);
  }, [profile.id, grade]);

  // Reset parent scroll container (.phone-world-scroll) whenever switching tabs/views
  useEffect(() => {
    let parentEl: HTMLElement | null = worldRootRef.current?.parentElement ?? null;
    while (parentEl) {
      if (parentEl.scrollTop > 0) {
        parentEl.scrollTop = 0;
      }
      parentEl = parentEl.parentElement;
    }
    if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
      window.scrollTo(0, 0);
    }
  }, [activeView, profile.id, grade]);

  const handleChangePaint = (vehicleId: string, colorIndex: number) => {
    setPaintMap((prev) => {
      const next = { ...prev, [vehicleId]: colorIndex };
      savePaintMap(profile.id, next);
      return next;
    });
  };

  // Active vehicle for home showcase
  const activeVehicle = getVehicleById(profile.selectedVehicle);
  const activeExtras =
    VEHICLE_EXTRAS[activeVehicle.id] ?? VEHICLE_EXTRAS.excavator;
  const activeColorIdx =
    (paintMap[activeVehicle.id] ?? 0) % activeVehicle.colors.length;
  const activeColor = activeVehicle.colors[activeColorIdx];

  // Current Jiangsu construction site banner
  const activeCityId = FEATURED_SITE_IDS[siteIdx % FEATURED_SITE_IDS.length];
  const propCity = cities.find((c) => c.id === activeCityId);
  const fallbackCity = FALLBACK_JIANGSU_SITES[activeCityId];
  const bannerEmoji = propCity?.emoji || fallbackCity.emoji;
  const bannerSiteName =
    propCity?.vehicleSite || fallbackCity.vehicleSite;
  const bannerFact = propCity?.cultureFact || fallbackCity.cultureFact;
  const bannerCityName = propCity?.name || fallbackCity.name;

  // Questions filtered by active grade (fallback to vehicle-grade questions if empty)
  const effectiveGrade: GradeId = isVehicleGrade(grade) ? grade : 'k3';
  const isEarlyKid = effectiveGrade === 'k1' || effectiveGrade === 'k3';
  const ageBand = isEarlyKid ? 'k' : 'g12';
  const bandClass = isEarlyKid ? 'vw-band--k' : 'vw-band--g12';

  const gradeQuestions = useMemo(() => {
    const exact = questions.filter((q) => q.grade === effectiveGrade);
    if (exact.length > 0) return exact;
    return questions.filter((q) => isVehicleGrade(q.grade));
  }, [questions, effectiveGrade]);

  // Pending review variant items (isolated per child profile!)
  const pendingReviews = useMemo(() => {
    const list = profile.reviewQueue.filter(
      (r) => !r.mastered && isVehicleGrade(r.grade)
    );
    return [...list].sort((a, b) => {
      const aMatch = a.grade === effectiveGrade ? 0 : 1;
      const bMatch = b.grade === effectiveGrade ? 0 : 1;
      if (aMatch !== bMatch) return aMatch - bMatch;
      return b.addedAt - a.addedAt;
    });
  }, [profile.reviewQueue, effectiveGrade]);

  // Check if any locked vehicle can be unlocked right now
  const unlockableVehiclesCount = useMemo(
    () =>
      VEHICLES_CATALOG.filter(
        (v) =>
          !profile.unlockedVehicles.includes(v.id) &&
          profile.stars >= v.unlockStars
      ).length,
    [profile.unlockedVehicles, profile.stars]
  );

  // Recommended subject for bouncing finger guide
  const recommendedSubject: SubjectId = useMemo(() => {
    for (const subj of SUBJECT_ORDER) {
      const subQs = gradeQuestions.filter((q) => q.subject === subj);
      const hasUnfinished = subQs.some(
        (q) => !profile.completedQuestionIds.includes(q.id)
      );
      if (hasUnfinished) return subj;
    }
    return 'math';
  }, [gradeQuestions, profile.completedQuestionIds]);

  const handleTapHeroVehicle = () => {
    setHeroAnim('action');
    setShowSloganBubble(true);
    audio.playSfx('tap');
    audio.speak(activeVehicle.slogan, 'zh-CN');
    window.setTimeout(() => {
      setHeroAnim('idle');
    }, 1800);
  };

  const handleCycleSiteBanner = () => {
    const nextIdx = (siteIdx + 1) % FEATURED_SITE_IDS.length;
    setSiteIdx(nextIdx);
    const nextCityId = FEATURED_SITE_IDS[nextIdx];
    const pCity = cities.find((c) => c.id === nextCityId);
    const fCity = FALLBACK_JIANGSU_SITES[nextCityId];
    const siteLabel = pCity?.vehicleSite || fCity.vehicleSite;
    const factLabel = pCity?.cultureFact || fCity.cultureFact;
    audio.playSfx('tap');
    audio.speak(`欢迎来到${siteLabel}！${factLabel}`, 'zh-CN');
  };

  const buildSubjectBatch = (subject: SubjectId, round: number): MissionQueueEntry[] => {
    // Prefer runtime random generator (#38) so every session generates fresh questions!
    if (typeof onGenerateQuestions === 'function') {
      const generated = onGenerateQuestions(effectiveGrade, subject, BATCH_SIZE);
      if (Array.isArray(generated) && generated.length > 0) {
        return generated.map((q) => ({ question: q, isReviewVariant: false }));
      }
    }

    const pool = gradeQuestions.filter((q) => q.subject === subject);
    if (pool.length === 0) return [];

    // Fallback: prioritize unfinished questions from static pool
    const unfinished = pool.filter(
      (q) => !profile.completedQuestionIds.includes(q.id)
    );
    const finished = pool.filter((q) =>
      profile.completedQuestionIds.includes(q.id)
    );
    const ordered = [...unfinished, ...finished];

    if (ordered.length <= BATCH_SIZE) {
      return ordered.map((q) => ({ question: q, isReviewVariant: false }));
    }

    const start = (round * BATCH_SIZE) % ordered.length;
    const picked: typeof ordered = [];
    for (let i = 0; i < Math.min(BATCH_SIZE, ordered.length); i++) {
      picked.push(ordered[(start + i) % ordered.length]);
    }
    return picked.map((q) => ({ question: q, isReviewVariant: false }));
  };

  const handleStartSubjectMission = (subject: SubjectId) => {
    const queue = buildSubjectBatch(subject, 0);
    if (queue.length === 0) {
      audio.playSfx('hint');
      audio.speak('该工地正在备料中，先去旁边的工地看看吧！', 'zh-CN');
      return;
    }

    audio.playSfx('tap');
    setActiveSubject(subject);
    setBatchRound(0);
    setMissionTitle(SUBJECT_SITE_CARDS[subject].siteName);
    setMissionEntries(queue);
    setActiveView('mission');
  };

  const handleStartAnotherBatch = () => {
    if (!activeSubject) {
      setActiveView('home');
      return;
    }
    const nextRound = batchRound + 1;
    const queue = buildSubjectBatch(activeSubject, nextRound);
    setBatchRound(nextRound);
    setMissionEntries(queue);
  };

  const handleStartReviewCamp = () => {
    if (pendingReviews.length === 0) {
      audio.playSfx('success');
      audio.speak(
        '太棒啦！所有工地任务都检修完毕，没有待修错题哦！快去施工闯关吧！',
        'zh-CN'
      );
      return;
    }

    const queue: MissionQueueEntry[] = pendingReviews
      .slice(0, BATCH_SIZE)
      .map((record) => ({
        question: record.variantQuestion,
        isReviewVariant: true,
        originalQuestionId: record.originalQuestionId,
      }));

    audio.playSfx('tap');
    setActiveSubject(null);
    setBatchRound(0);
    setMissionTitle('检修特训营 · 变式重练');
    setMissionEntries(queue);
    setActiveView('mission');
  };

  if (activeView === 'garage') {
    return (
      <div
        ref={worldRootRef}
        className={`vw-root ${bandClass}`}
        data-age-band={ageBand}
      >
        <GarageModal
          profile={profile}
          audio={audio}
          paintMap={paintMap}
          onChangePaint={handleChangePaint}
          onUnlockVehicle={onUnlockVehicle}
          onSelectVehicle={onSelectVehicle}
          onClose={() => setActiveView('home')}
        />
      </div>
    );
  }

  if (activeView === 'mission') {
    const subjPoolCount = activeSubject
      ? gradeQuestions.filter((q) => q.subject === activeSubject).length
      : 0;
    return (
      <div
        ref={worldRootRef}
        className={`vw-root ${bandClass}`}
        data-age-band={ageBand}
      >
        <MissionStage
          entries={missionEntries}
          title={missionTitle}
          grade={effectiveGrade}
          profile={profile}
          cities={cities}
          audio={audio}
          paintMap={paintMap}
          hasMoreQuestions={
            typeof onGenerateQuestions === 'function' || subjPoolCount > BATCH_SIZE
          }
          onStartAnotherBatch={
            activeSubject ? handleStartAnotherBatch : undefined
          }
          onCompleteQuestion={onCompleteQuestion}
          onUnlockVehicle={onUnlockVehicle}
          onSelectVehicle={onSelectVehicle}
          onUnlockCity={onUnlockCity}
          onOpenGarage={() => setActiveView('garage')}
          onExit={() => setActiveView('home')}
        />
      </div>
    );
  }

  const gradeInfo = GRADE_META[effectiveGrade];

  return (
    <div
      ref={worldRootRef}
      className={`vw-root ${bandClass}`}
      data-age-band={ageBand}
      data-testid="vehicle-world-home"
    >
      {/* Jiangsu Infrastructure Construction Site Banner */}
      <section className="vw-site-banner">
        <button
          type="button"
          className="vw-site-banner__main"
          onClick={() => {
            audio.playSfx('tap');
            audio.speak(`${bannerSiteName}！${bannerFact}`, 'zh-CN');
          }}
        >
          <span className="vw-site-banner__emoji">{bannerEmoji}</span>
          <div className="vw-site-banner__info">
            <div className="vw-site-banner__top">
              <span className="vw-site-banner__tag">江苏基建工地</span>
              <span className="vw-site-banner__city">{bannerCityName}站</span>
            </div>
            <div className="vw-site-banner__title">{bannerSiteName}</div>
          </div>
          <span className="vw-site-banner__audio" aria-hidden="true">
            🔊
          </span>
        </button>

        <button
          type="button"
          className="vw-site-banner__switch"
          onClick={handleCycleSiteBanner}
          aria-label="切换江苏基建工地"
        >
          <span>🔄</span>
          <span>换工地</span>
        </button>
      </section>

      {/* Main Animated SVG Vehicle Hero Stage */}
      <section className="vw-home-hero">
        <div className="vw-home-hero__clouds" aria-hidden="true">
          <span className="vw-cloud vw-cloud--1">☁️</span>
          <span className="vw-cloud vw-cloud--2">☀️</span>
          <span className="vw-cloud vw-cloud--3">☁️</span>
        </div>

        <div className="vw-home-hero__header">
          <div className="vw-home-hero__veh-badge">
            <span>{activeExtras.badgeEmoji}</span>
            <span>{activeVehicle.name}</span>
          </div>
          <div className="vw-home-hero__stats">
            <span className="vw-home-stat-chip">⭐ {profile.stars}</span>
            {profile.streak > 0 && (
              <span className="vw-home-stat-chip vw-home-stat-chip--streak">
                🔥 {profile.streak}连对
              </span>
            )}
          </div>
        </div>

        {showSloganBubble && (
          <div className="vw-home-hero__bubble">{activeVehicle.slogan}</div>
        )}

        <div
          className="vw-home-hero__stage"
          role="button"
          tabIndex={0}
          data-testid="home-active-vehicle-stage"
          onClick={handleTapHeroVehicle}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') handleTapHeroVehicle();
          }}
          aria-label={`点击${activeVehicle.name}鸣笛并展示动作`}
        >
          <VehicleSvg
            vehicleId={activeVehicle.id}
            primaryColor={activeColor}
            animState={heroAnim}
          />
        </div>

        {/* Two Chunky Action Buttons Below Vehicle: Honk/Act & Garage */}
        <div className="vw-home-hero__btns">
          <button
            type="button"
            className="vw-hero-btn vw-hero-btn--horn"
            onClick={handleTapHeroVehicle}
          >
            <span className="vw-hero-btn__icon">🔊</span>
            <span>{activeExtras.actionLabel}</span>
          </button>

          <button
            type="button"
            data-testid="open-garage-btn"
            className={`vw-hero-btn vw-hero-btn--garage ${
              unlockableVehiclesCount > 0 ? 'vw-glow-gold' : ''
            }`}
            onClick={() => {
              audio.playSfx('tap');
              audio.speak(
                '欢迎来到我的工程车库！可以用星星解锁新车，还能给车身换漂亮颜色哦！',
                'zh-CN'
              );
              setActiveView('garage');
            }}
          >
            <span className="vw-hero-btn__icon">🏠</span>
            <span>我的工程车库</span>
            <span className="vw-hero-btn__count">
              {unlockableVehiclesCount > 0
                ? `✨可提${unlockableVehiclesCount}辆`
                : `${profile.unlockedVehicles.length}/7`}
            </span>
          </button>
        </div>
      </section>

      {/* Age / K-2 Grade Quick Switch Bar */}
      <section className="vw-grade-strip" aria-label="幼低段学段切换">
        {K2_GRADES.map((gId) => {
          const meta = GRADE_META[gId];
          const isCurrent = gId === effectiveGrade;
          return (
            <button
              key={gId}
              type="button"
              className={`vw-grade-pill ${
                isCurrent ? 'vw-grade-pill--active' : ''
              }`}
              onClick={() => {
                if (gId !== grade) {
                  audio.playSfx('tap');
                  audio.speak(`切换到${meta.label}`, 'zh-CN');
                  onGradeChange(gId);
                } else {
                  audio.playSfx('tap');
                  audio.speak(`当前是${meta.label}，${meta.ageLabel}`, 'zh-CN');
                }
              }}
            >
              <span className="vw-grade-pill__short">{meta.shortLabel}</span>
              <span className="vw-grade-pill__age">{meta.ageLabel}</span>
            </button>
          );
        })}
      </section>

      {/* Four Major Construction Mission Entries (2x2 Tactile Grid) */}
      <section className="vw-missions-section">
        <div className="vw-section-heading">
          <span>🚧 {gradeInfo.shortLabel}四大施工任务（点🔊听介绍，点卡片出发）</span>
        </div>

        <div className="vw-subject-grid">
          {SUBJECT_ORDER.map((subj) => {
            const card = SUBJECT_SITE_CARDS[subj];
            const meta = SUBJECT_META[subj];
            const subQs = gradeQuestions.filter((q) => q.subject === subj);
            const doneCount = subQs.filter((q) =>
              profile.completedQuestionIds.includes(q.id)
            ).length;
            const isRecommended =
              pendingReviews.length === 0 && subj === recommendedSubject;

            return (
              <div
                key={subj}
                className={`vw-subject-card ${
                  isRecommended ? 'vw-glow-gold' : ''
                }`}
                style={{
                  background: card.bgGradient,
                  borderColor: card.borderColor,
                }}
              >
                <button
                  type="button"
                  data-testid={`subject-entry-${subj}`}
                  className="vw-subject-card__hit"
                  onClick={() => handleStartSubjectMission(subj)}
                >
                  <div className="vw-subject-card__icons">
                    <span className="vw-subject-card__emoji">
                      {card.bigEmoji}
                    </span>
                    <span className="vw-subject-card__subicon">
                      {card.subIcon}
                    </span>
                  </div>
                  <div
                    className="vw-subject-card__title"
                    style={{ color: card.accentColor }}
                  >
                    {card.siteName}
                  </div>
                  <div className="vw-subject-card__desc">{meta.textbook}</div>
                  <div className="vw-subject-card__progress">
                    <span>
                      ⭐ 已闯 {doneCount}/{subQs.length} 关
                    </span>
                  </div>

                  {isRecommended && (
                    <span
                      className="vw-floating-hand vw-floating-hand--card"
                      aria-hidden="true"
                    >
                      👆
                    </span>
                  )}
                </button>

                {/* Independent Voice Speaker Button for Non-Reading Kids */}
                <button
                  type="button"
                  className="vw-mini-speaker vw-subject-card__speaker"
                  onClick={(e) => {
                    e.stopPropagation();
                    audio.playSfx('tap');
                    audio.speak(card.voiceIntro, 'zh-CN');
                  }}
                  aria-label={`听${card.siteName}语音介绍`}
                >
                  🔊
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Review & Variant Retraining Camp Entry (检修特训营) */}
      <section className="vw-review-section">
        <div
          className={`vw-review-banner ${
            pendingReviews.length > 0 ? 'vw-glow-gold' : ''
          }`}
        >
          <button
            type="button"
            data-testid="open-review-camp-btn"
            className="vw-review-banner__hit"
            onClick={handleStartReviewCamp}
          >
            <div className="vw-review-banner__icon-box">
              <span>🛠️</span>
              {pendingReviews.length > 0 && (
                <span
                  className="vw-review-banner__badge"
                  data-testid="review-pending-badge"
                >
                  {pendingReviews.length}
                </span>
              )}
            </div>

            <div className="vw-review-banner__body">
              <div className="vw-review-banner__title">
                检修特训营（错题变式重练）
              </div>
              <div className="vw-review-banner__sub">
                {pendingReviews.length > 0
                  ? `有 ${pendingReviews.length} 道变式新题待检修 · 一次过关奖双倍⭐`
                  : '✅ 全部检修完毕 · 工程质量棒棒哒！'}
              </div>
            </div>

            {pendingReviews.length > 0 && (
              <span className="vw-hand-inline" aria-hidden="true">
                👆
              </span>
            )}
          </button>

          <button
            type="button"
            className="vw-mini-speaker vw-review-banner__speaker"
            onClick={(e) => {
              e.stopPropagation();
              audio.playSfx('tap');
              audio.speak(
                pendingReviews.length > 0
                  ? `检修特训营！你有 ${pendingReviews.length} 道新换数字的变式题等你挑战，一次做对奖励双倍星星哦！`
                  : '检修特训营！目前没有待检修的题目，你太棒啦！',
                'zh-CN'
              );
            }}
            aria-label="听检修特训营语音介绍"
          >
            🔊
          </button>
        </div>
      </section>
    </div>
  );
};
