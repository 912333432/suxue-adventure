import React, { useEffect, useMemo, useState } from 'react';
import {
  GRADE_META,
  isVehicleGrade,
  JiangsuCityMeta,
  MistakeRecord,
  QuestionItem,
  SUBJECT_META,
  SubjectId,
  WorldProps,
} from '../../types';
import {
  FALLBACK_JIANGSU_CITIES,
  HERO_EXTENDED_META,
  HEROES_CATALOG,
} from './catalog';
import { ArenaTask, ChallengeArena } from './ChallengeArena';
import { HeroAvatar } from './HeroAvatar';
import { JiangsuMap } from './JiangsuMap';
import './heroes.css';

type PrimaryTab = 'map' | 'subjects' | 'review' | 'codex';
type CodexSection = 'heroes' | 'cities';

interface ActiveSession {
  modeTitle: string;
  modeKind: 'city' | 'subject' | 'review';
  targetCityId?: JiangsuCityMeta['id'];
  tasks: ArenaTask[];
}

const SUBJECT_ORDER: SubjectId[] = ['math', 'chinese', 'english', 'jiangsu'];

const SUBJECT_HIGHLIGHTS: Record<SubjectId, { tag: string; desc: string }> = {
  math: {
    tag: '招牌：解决问题的策略',
    desc: '动态比例线段图 · 条件整理表 · 逆向倒推与假设替换',
  },
  chinese: {
    tag: '江南文脉 · 古诗文破阵',
    desc: '必背古诗词飞花拼句 · 小古文推理 · 字词病句辨析',
  },
  english: {
    tag: '译林同步 · 情景听说',
    desc: '地道英语对话气泡拼装 · 原声朗读 · 语法时态实战',
  },
  jiangsu: {
    tag: '十三太保 · 科学非遗',
    desc: '江苏十三城历史地理非遗 · 苏教版小学科学实验探究',
  },
};

const INTERACTION_BADGE: Record<string, string> = {
  strategy: '📐 策略图解',
  assemble: '🧩 词句拼装',
  choice: '⚡ 战术推理',
  balance: '⚖️ 能量配平',
};

export const HeroWorld: React.FC<WorldProps> = ({
  profile,
  grade,
  questions,
  cities,
  audio,
  onCompleteQuestion,
  onUnlockHero,
  onSelectHero,
  onUnlockCity,
}) => {
  const [activeTab, setActiveTab] = useState<PrimaryTab>('map');
  const [codexSection, setCodexSection] = useState<CodexSection>('heroes');
  const [expandedSubject, setExpandedSubject] = useState<SubjectId | null>(null);
  const [activeSession, setActiveSession] = useState<ActiveSession | null>(null);
  const [sessionCombo, setSessionCombo] = useState<number>(profile.streak || 0);
  const [heroBurst, setHeroBurst] = useState(false);

  const activeCities = cities.length > 0 ? cities : FALLBACK_JIANGSU_CITIES;

  // Reset active challenge session cleanly whenever child profile or active grade changes
  useEffect(() => {
    setActiveSession(null);
    setSessionCombo(profile.streak || 0);
  }, [profile.id, grade]);

  // Reset scroll container to top when switching views/stages so top bars are never clipped
  useEffect(() => {
    if (typeof document !== 'undefined') {
      const scroller = document.getElementById('world-scroll-container');
      if (scroller) {
        scroller.scrollTop = 0;
      }
    }
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  }, [activeSession, activeTab, codexSection, profile.id, grade]);

  // Filter G3-G6 questions
  const heroPoolQuestions = useMemo(() => {
    const g36 = questions.filter((q) => !isVehicleGrade(q.grade));
    return g36.length > 0 ? g36 : questions;
  }, [questions]);

  const gradeQuestions = useMemo(() => {
    const exact = heroPoolQuestions.filter((q) => q.grade === grade);
    return exact.length > 0 ? exact : heroPoolQuestions;
  }, [heroPoolQuestions, grade]);

  // Selected Teen Hero
  const selectedHero = useMemo(() => {
    return (
      HEROES_CATALOG.find((h) => h.id === profile.selectedHero) ??
      HEROES_CATALOG[0]
    );
  }, [profile.selectedHero]);

  const selectedHeroExt =
    HERO_EXTENDED_META[selectedHero.id] ?? HERO_EXTENDED_META['jinling-mecha'];

  // Pending & Mastered Mistake Variant Records (prioritize G3-G6 or active profile items)
  const pendingReviews = useMemo(() => {
    return profile.reviewQueue.filter(
      (r) => !r.mastered && (!isVehicleGrade(r.grade) || r.grade === grade)
    );
  }, [profile.reviewQueue, grade]);

  const masteredReviews = useMemo(() => {
    return profile.reviewQueue.filter(
      (r) => r.mastered && (!isVehicleGrade(r.grade) || r.grade === grade)
    );
  }, [profile.reviewQueue, grade]);

  // City completion stats across G3-G6 pool
  const cityQuestionStats = useMemo(() => {
    const completedSet = new Set(profile.completedQuestionIds);
    const stats: Record<string, { total: number; completed: number }> = {};
    for (const c of activeCities) {
      stats[c.id] = { total: 0, completed: 0 };
    }
    for (const q of heroPoolQuestions) {
      if (!stats[q.cityId]) {
        stats[q.cityId] = { total: 0, completed: 0 };
      }
      stats[q.cityId].total += 1;
      if (completedSet.has(q.id)) {
        stats[q.cityId].completed += 1;
      }
    }
    return stats;
  }, [activeCities, heroPoolQuestions, profile.completedQuestionIds]);

  const unlockedCitiesCount = useMemo(() => {
    const set = new Set(profile.unlockedCities);
    return activeCities.filter((c) => set.has(c.id)).length;
  }, [activeCities, profile.unlockedCities]);

  // Count how many heroes are ready to unlock right now
  const unlockableHeroesCount = useMemo(() => {
    return HEROES_CATALOG.filter(
      (h) =>
        h.unlockStars > 0 &&
        !profile.unlockedHeroes.includes(h.id) &&
        profile.stars >= h.unlockStars
    ).length;
  }, [profile.unlockedHeroes, profile.stars]);

  const handleHeroTap = () => {
    audio.playSfx('tap');
    setHeroBurst(true);
    audio.speak(`${selectedHero.title}${selectedHero.name}：${selectedHero.motto}`, 'zh-CN');
    window.setTimeout(() => setHeroBurst(false), 900);
  };

  // Start a City Guardian Challenge from Map or Codex
  const handleLaunchCityMission = (city: JiangsuCityMeta) => {
    audio.playSfx('tap');
    const completedSet = new Set(profile.completedQuestionIds);

    // 1) Active grade questions for this city (uncompleted first)
    const sameGradeCity = heroPoolQuestions
      .filter((q) => q.cityId === city.id && q.grade === grade)
      .sort((a, b) => Number(completedSet.has(a.id)) - Number(completedSet.has(b.id)));

    // 2) Cross-grade G3-G6 questions for this city to guarantee a rich 2~3 stage challenge for all 13 cities
    const otherGradeCity = heroPoolQuestions
      .filter((q) => q.cityId === city.id && q.grade !== grade)
      .sort((a, b) => Number(completedSet.has(a.id)) - Number(completedSet.has(b.id)));

    let chosen: QuestionItem[] = [...sameGradeCity, ...otherGradeCity].slice(0, 3);
    if (chosen.length === 0) {
      chosen = gradeQuestions.slice(0, 2);
    }

    setActiveSession({
      modeTitle: `${city.name}·${city.nickname}守护战`,
      modeKind: 'city',
      targetCityId: city.id,
      tasks: chosen.map((q) => ({ question: q })),
    });
  };

  // Start a Subject Special Training session (prioritizing signature interactions like 'strategy' for math)
  const handleLaunchSubjectSession = (
    subject: SubjectId,
    specificQuestion?: QuestionItem,
    strategyOnly?: boolean
  ) => {
    audio.playSfx('tap');
    if (specificQuestion) {
      setActiveSession({
        modeTitle: `${GRADE_META[grade].shortLabel}·${SUBJECT_META[subject].label}`,
        modeKind: 'subject',
        tasks: [{ question: specificQuestion }],
      });
      return;
    }

    const completedSet = new Set(profile.completedQuestionIds);
    let pool = gradeQuestions.filter((q) => q.subject === subject);
    if (strategyOnly) {
      const strat = pool.filter((q) => q.interaction === 'strategy');
      if (strat.length > 0) pool = strat;
    }

    const sorted = [...pool].sort((a, b) => {
      // Uncompleted first, then prioritize signature 'strategy' / 'assemble' interactions
      const compDiff = Number(completedSet.has(a.id)) - Number(completedSet.has(b.id));
      if (compDiff !== 0) return compDiff;
      const weight = (q: QuestionItem) =>
        q.interaction === 'strategy' ? 0 : q.interaction === 'assemble' ? 1 : 2;
      return weight(a) - weight(b);
    });

    const chosen = sorted.slice(0, 3);
    if (chosen.length === 0) return;

    setActiveSession({
      modeTitle: `${GRADE_META[grade].shortLabel}·${SUBJECT_META[subject].label}特训`,
      modeKind: 'subject',
      tasks: chosen.map((q) => ({ question: q })),
    });
  };

  // Start Mistake Variant Review Session
  const handleLaunchReviewSession = (singleRecord?: MistakeRecord) => {
    audio.playSfx('tap');
    const records = singleRecord ? [singleRecord] : pendingReviews;
    if (records.length === 0) return;

    setActiveSession({
      modeTitle: '破阵重练营 · 错题变式专训',
      modeKind: 'review',
      tasks: records.map((rec) => ({
        question: rec.variantQuestion,
        isReviewVariant: true,
        originalQuestionId: rec.originalQuestionId,
      })),
    });
  };

  return (
    <div className="hw-root">
      {/* Compact Neo-Guochao Tactical Hero Header */}
      <header className="hw-hero-banner">
        <div className="hw-hero-banner-left">
          <HeroAvatar
            heroId={selectedHero.id}
            size="md"
            active={heroBurst}
            onClick={handleHeroTap}
          />
          <div className="hw-hero-identity">
            <div className="hw-hero-title-row">
              <span className="hw-squad-tag">江海少年团</span>
              <span className="hw-grade-chip">{GRADE_META[grade].shortLabel}</span>
            </div>
            <h1 className="hw-hero-name">
              {selectedHero.title} · {selectedHero.name}
            </h1>
            <p className="hw-hero-motto">{selectedHero.motto}</p>
          </div>
        </div>

        <div className="hw-hero-stats-col">
          <div className="hw-stat-pills-row">
            <div className="hw-stat-pill is-gold" title="当前星力值">
              <span>⭐</span>
              <strong>{profile.stars}</strong>
            </div>
            <div className="hw-stat-pill is-jade" title="已点亮江苏城市">
              <span>🏮</span>
              <strong>{unlockedCitiesCount}/13</strong>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              audio.playSfx('tap');
              setActiveSession(null);
              setActiveTab('codex');
              setCodexSection('heroes');
            }}
            className="hw-switch-hero-pill"
          >
            ⚔️ 换将{unlockableHeroesCount > 0 ? `(${unlockableHeroesCount})` : ''}
          </button>
        </div>
      </header>

      {/* If inside an active battle/puzzle session, render ChallengeArena */}
      {activeSession ? (
        <ChallengeArena
          modeTitle={activeSession.modeTitle}
          modeKind={activeSession.modeKind}
          targetCityId={activeSession.targetCityId}
          tasks={activeSession.tasks}
          cities={activeCities}
          profile={profile}
          audio={audio}
          sessionCombo={sessionCombo}
          onUpdateCombo={setSessionCombo}
          onCompleteQuestion={onCompleteQuestion}
          onUnlockCity={onUnlockCity}
          onUnlockHero={onUnlockHero}
          onExit={() => {
            audio.playSfx('tap');
            setActiveSession(null);
          }}
        />
      ) : (
        <>
          {/* 4-Mode Primary Navigation Bar (48px+ touch height, zero overflow) */}
          <nav className="hw-nav-tabs" aria-label="少年团探索模式切换">
            <button
              type="button"
              onClick={() => {
                audio.playSfx('tap');
                setActiveTab('map');
              }}
              className={`hw-tab-btn ${activeTab === 'map' ? 'is-active' : ''}`}
            >
              <span className="hw-tab-icon">🗺️</span>
              <span className="hw-tab-label">十三城地图</span>
            </button>

            <button
              type="button"
              onClick={() => {
                audio.playSfx('tap');
                setActiveTab('subjects');
              }}
              className={`hw-tab-btn ${activeTab === 'subjects' ? 'is-active' : ''}`}
            >
              <span className="hw-tab-icon">⚔️</span>
              <span className="hw-tab-label">四科特训</span>
            </button>

            <button
              type="button"
              onClick={() => {
                audio.playSfx('tap');
                setActiveTab('review');
              }}
              className={`hw-tab-btn ${activeTab === 'review' ? 'is-active' : ''}`}
            >
              <span className="hw-tab-icon">⚡</span>
              <span className="hw-tab-label">破阵重练</span>
              {pendingReviews.length > 0 && (
                <span className="hw-tab-badge">{pendingReviews.length}</span>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                audio.playSfx('tap');
                setActiveTab('codex');
              }}
              className={`hw-tab-btn ${activeTab === 'codex' ? 'is-active' : ''}`}
            >
              <span className="hw-tab-icon">🛡️</span>
              <span className="hw-tab-label">英雄图鉴</span>
              {unlockableHeroesCount > 0 && (
                <span className="hw-tab-badge is-jade">{unlockableHeroesCount}</span>
              )}
            </button>
          </nav>

          {/* TAB 1: Jiangsu 13-City Interactive Exploration Map */}
          {activeTab === 'map' && (
            <div className="hw-view-pane">
              {pendingReviews.length > 0 && (
                <button
                  type="button"
                  onClick={() => handleLaunchReviewSession()}
                  className="hw-review-alert-bar"
                >
                  <span>
                    ⚡ 破阵重练营有 <strong>{pendingReviews.length}</strong> 道同考点变式题待攻克
                  </span>
                  <span className="hw-review-alert-cta">双倍星闯关 →</span>
                </button>
              )}

              <JiangsuMap
                cities={activeCities}
                unlockedCities={profile.unlockedCities}
                cityQuestionStats={cityQuestionStats}
                onSelectCity={handleLaunchCityMission}
              />
            </div>
          )}

          {/* TAB 2: Four-Subject Special Training (Sujiao Math, Bubian Chinese, Yilin English, Jiangsu Science/Culture) */}
          {activeTab === 'subjects' && (
            <div className="hw-view-pane">
              <div className="hw-section-intro">
                <span className="hw-section-kicker">
                  {GRADE_META[grade].label} · 江苏同步特训营
                </span>
                <p className="hw-section-desc">
                  任选一科开启 3 关连闯特训，或展开题单直选苏教策略线段图、古诗词飞花令与译林情景交际！
                </p>
              </div>

              <div className="hw-subject-grid">
                {SUBJECT_ORDER.map((subj) => {
                  const meta = SUBJECT_META[subj];
                  const hl = SUBJECT_HIGHLIGHTS[subj];
                  const subjQuestions = gradeQuestions.filter((q) => q.subject === subj);
                  const completedSet = new Set(profile.completedQuestionIds);
                  const doneCount = subjQuestions.filter((q) => completedSet.has(q.id)).length;
                  const hasStrategy = subjQuestions.some((q) => q.interaction === 'strategy');
                  const isOpen = expandedSubject === subj;

                  return (
                    <div
                      key={subj}
                      className="hw-subject-card"
                      style={{ borderColor: `${meta.color}55` }}
                    >
                      <div className="hw-subject-top">
                        <div
                          className="hw-subject-icon"
                          style={{ background: `${meta.color}26`, color: meta.color }}
                        >
                          {meta.icon}
                        </div>
                        <div className="hw-subject-info">
                          <div className="hw-subject-title-row">
                            <h3>{meta.label}</h3>
                            <span className="hw-textbook-pill">{meta.textbook}</span>
                          </div>
                          <span className="hw-subject-hl" style={{ color: meta.color }}>
                            {hl.tag}
                          </span>
                          <p className="hw-subject-desc">{hl.desc}</p>
                        </div>
                      </div>

                      <div className="hw-subject-actions">
                        <button
                          type="button"
                          onClick={() => handleLaunchSubjectSession(subj)}
                          className="hw-subj-start-btn"
                          style={{ background: meta.color }}
                        >
                          ⚔️ 开始特训 ({doneCount}/{subjQuestions.length})
                        </button>

                        {hasStrategy && (
                          <button
                            type="button"
                            onClick={() => handleLaunchSubjectSession(subj, undefined, true)}
                            className="hw-subj-strat-btn"
                          >
                            📐 策略图专训
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => {
                            audio.playSfx('tap');
                            setExpandedSubject(isOpen ? null : subj);
                          }}
                          className="hw-subj-expand-btn"
                        >
                          {isOpen ? '收起 ▲' : '选关 ▼'}
                        </button>
                      </div>

                      {isOpen && (
                        <div className="hw-mission-list">
                          {subjQuestions.map((q, qIdx) => {
                            const done = completedSet.has(q.id);
                            const cityMeta = activeCities.find((c) => c.id === q.cityId);
                            return (
                              <button
                                key={q.id}
                                type="button"
                                onClick={() => handleLaunchSubjectSession(subj, q)}
                                className={`hw-mission-item ${done ? 'is-done' : ''}`}
                              >
                                <div className="hw-mission-left">
                                  <span className="hw-mission-idx">0{qIdx + 1}</span>
                                  <div>
                                    <strong>{q.sceneTitle}</strong>
                                    <small>
                                      {INTERACTION_BADGE[q.interaction] ?? '⚡ 闯关'} ·{' '}
                                      {cityMeta ? cityMeta.name : q.cityId}
                                    </small>
                                  </div>
                                </div>
                                <span className="hw-mission-go">
                                  {done ? '★ 已破阵' : '挑战 →'}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 3: Mistake Variant Re-practice Camp (破阵重练营) */}
          {activeTab === 'review' && (
            <div className="hw-view-pane">
              <div className="hw-review-hero-card">
                <div>
                  <span className="hw-section-kicker">反机械背答案 · 同考点变式突破</span>
                  <h2 className="hw-review-title">⚡ 少年团破阵重练营</h2>
                  <p className="hw-section-desc">
                    曾借战术锦囊通关的关卡会自动生成<strong>新数字/新情境变式题</strong>。一次独立破阵可获 <strong>+6 ⭐ 双倍星力</strong>并销项！
                  </p>
                </div>

                {pendingReviews.length > 0 && (
                  <button
                    type="button"
                    onClick={() => handleLaunchReviewSession()}
                    className="hw-primary-btn"
                  >
                    🔥 一键连闯全部变式 ({pendingReviews.length} 题)
                  </button>
                )}
              </div>

              {pendingReviews.length === 0 ? (
                <div className="hw-empty-card">
                  <span className="hw-empty-icon">🛡️</span>
                  <h3>当前零待练变式错题！</h3>
                  <p>
                    在十三城地图或四科特训中若遇到难题开启了战术锦囊，系统会自动为你定制同考点变式题放入此处。
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab('map')}
                    className="hw-primary-btn"
                  >
                    🗺️ 前往十三城地图闯关
                  </button>
                </div>
              ) : (
                <div className="hw-review-list">
                  {pendingReviews.map((rec) => {
                    const sMeta = SUBJECT_META[rec.subject];
                    return (
                      <div key={rec.originalQuestionId} className="hw-review-item">
                        <div className="hw-review-item-top">
                          <span
                            className="hw-review-subj"
                            style={{ background: `${sMeta.color}24`, color: sMeta.color }}
                          >
                            {sMeta.icon} {sMeta.label} · {GRADE_META[rec.grade].shortLabel}
                          </span>
                          <span className="hw-review-wrong-tag">
                            待攻克变式 · 曾失误 {rec.wrongCount} 次
                          </span>
                        </div>
                        <h4 className="hw-review-qtitle">
                          {rec.variantQuestion.sceneTitle}（变式挑战）
                        </h4>
                        <p className="hw-review-qprompt">{rec.variantQuestion.prompt}</p>
                        <button
                          type="button"
                          onClick={() => handleLaunchReviewSession(rec)}
                          className="hw-review-go-btn"
                        >
                          ⚡ 立即破阵赢 +6 ⭐ 双倍星
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}

              {masteredReviews.length > 0 && (
                <div className="hw-mastered-box">
                  <h4 className="hw-mastered-title">
                    🏆 已彻底掌握的变式档案（{masteredReviews.length}）
                  </h4>
                  {masteredReviews.map((rec) => (
                    <div key={`m-${rec.originalQuestionId}`} className="hw-mastered-row">
                      <span>
                        ✨ {SUBJECT_META[rec.subject].icon} {rec.variantQuestion.sceneTitle}
                      </span>
                      <span className="hw-mastered-tag">已销项掌握</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: Hero Squad & 13-City Cultural Heritage Codex (英雄小队与十三城风物图鉴) */}
          {activeTab === 'codex' && (
            <div className="hw-view-pane">
              <div className="hw-codex-switcher">
                <button
                  type="button"
                  onClick={() => {
                    audio.playSfx('tap');
                    setCodexSection('heroes');
                  }}
                  className={`hw-codex-subbtn ${codexSection === 'heroes' ? 'is-active' : ''}`}
                >
                  ⚔️ 少年英雄小队 ({HEROES_CATALOG.length})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    audio.playSfx('tap');
                    setCodexSection('cities');
                  }}
                  className={`hw-codex-subbtn ${codexSection === 'cities' ? 'is-active' : ''}`}
                >
                  🏮 十三城风物图鉴 ({unlockedCitiesCount}/{activeCities.length})
                </button>
              </div>

              {codexSection === 'heroes' ? (
                <div className="hw-heroes-list">
                  {HEROES_CATALOG.map((hero) => {
                    const ext =
                      HERO_EXTENDED_META[hero.id] ?? HERO_EXTENDED_META['jinling-mecha'];
                    const isUnlocked =
                      hero.unlockStars === 0 || profile.unlockedHeroes.includes(hero.id);
                    const isSelected = selectedHero.id === hero.id;
                    const canUnlockNow = !isUnlocked && profile.stars >= hero.unlockStars;

                    return (
                      <div
                        key={hero.id}
                        className={`hw-hero-card ${isSelected ? 'is-selected' : ''} ${
                          !isUnlocked ? 'is-locked-card' : ''
                        }`}
                        style={{
                          borderColor: isSelected ? hero.themeColor : `${hero.themeColor}44`,
                        }}
                      >
                        <div className="hw-hero-card-main">
                          <HeroAvatar
                            heroId={hero.id}
                            size="lg"
                            active={isSelected}
                            onClick={() => {
                              audio.playSfx('tap');
                              audio.speak(`${hero.title}${hero.name}：${hero.motto}`, 'zh-CN');
                            }}
                          />
                          <div className="hw-hero-card-body">
                            <span
                              className="hw-hero-card-badge"
                              style={{ background: ext.gradient }}
                            >
                              {ext.badgeTag}
                            </span>
                            <h3 className="hw-hero-card-name">
                              {hero.title} · {hero.name}
                            </h3>
                            <p className="hw-hero-card-spec">专精：{hero.specialty}</p>
                            <p className="hw-hero-card-origin">
                              据点：{ext.originCity} · 法宝：{ext.relicName}
                            </p>
                            <blockquote className="hw-hero-card-motto">
                              “{hero.motto}”
                            </blockquote>
                          </div>
                        </div>

                        <div className="hw-hero-card-actions">
                          <button
                            type="button"
                            onClick={() =>
                              audio.speak(`${hero.title}${hero.name}：${hero.motto}`, 'zh-CN')
                            }
                            className="hw-secondary-btn"
                          >
                            🔊 语音宣言
                          </button>

                          {isUnlocked ? (
                            <button
                              type="button"
                              disabled={isSelected}
                              onClick={() => {
                                audio.playSfx('tap');
                                onSelectHero(hero.id);
                              }}
                              className={`hw-hero-action-btn ${isSelected ? 'is-current' : ''}`}
                              style={
                                !isSelected ? { background: hero.themeColor, color: '#081120' } : {}
                              }
                            >
                              {isSelected ? '★ 当前出战队长' : '⚡ 设为出战队长'}
                            </button>
                          ) : canUnlockNow ? (
                            <button
                              type="button"
                              onClick={() => {
                                audio.playSfx('unlock');
                                onUnlockHero(hero.id);
                                onSelectHero(hero.id);
                              }}
                              className="hw-hero-action-btn is-unlockable"
                            >
                              ✨ 立即招募入队 ({hero.unlockStars} ⭐)
                            </button>
                          ) : (
                            <button
                              type="button"
                              disabled
                              className="hw-hero-action-btn is-locked"
                            >
                              🔒 {hero.unlockStars} ⭐ 解锁 (当前 {profile.stars} ⭐)
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="hw-codex-cities">
                  {activeCities.map((city) => {
                    const unlocked = profile.unlockedCities.includes(city.id);
                    return (
                      <div
                        key={`codex-${city.id}`}
                        className={`hw-city-codex-card ${unlocked ? 'is-lit' : ''}`}
                      >
                        <div className="hw-city-codex-top">
                          <div className="hw-city-codex-title">
                            <span className="hw-city-codex-emoji">{city.emoji}</span>
                            <div>
                              <h3>
                                {city.name} · <small>{city.nickname}</small>
                              </h3>
                              <span className="hw-city-codex-landmark">
                                守护地标：{city.landmark}
                              </span>
                            </div>
                          </div>
                          <span
                            className={`hw-city-codex-status ${unlocked ? 'is-lit' : ''}`}
                          >
                            {unlocked ? '★ 已点亮' : '待点亮'}
                          </span>
                        </div>

                        <p className="hw-city-codex-fact">{city.cultureFact}</p>

                        <div className="hw-city-codex-actions">
                          <button
                            type="button"
                            onClick={() =>
                              audio.speak(
                                `${city.name}，${city.nickname}。代表地标：${city.landmark}。${city.cultureFact}`,
                                'zh-CN'
                              )
                            }
                            className="hw-secondary-btn"
                          >
                            🔊 听风物讲解
                          </button>
                          <button
                            type="button"
                            onClick={() => handleLaunchCityMission(city)}
                            className="hw-city-challenge-btn"
                          >
                            ⚔️ {unlocked ? '重温守护关卡' : '闯关点亮勋章'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Contextual Hero Specialty Footer Tip */}
          <footer className="hw-footer-tip">
            <span>🛡️ 队长加成：{selectedHeroExt.originCity}</span>
            <span>· {selectedHero.specialty}</span>
          </footer>
        </>
      )}
    </div>
  );
};
