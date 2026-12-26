import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { generateK2Questions, K2_QUESTIONS } from './data/k2';
import {
  G36_QUESTIONS,
  generateG36Questions,
  JIANGSU_CITIES,
} from './data/g36';
import { VehicleWorld, VEHICLES_CATALOG } from './modes/vehicles';
import { HeroWorld, HEROES_CATALOG } from './modes/heroes';
import {
  EyeCareOverlay,
  ParentDashboardModal,
  PhoneShell,
  ProfileSwitcherModal,
  ReviewPracticeModal,
  TopNavBar,
  useAudioController,
  VoiceCompanionBanner,
} from './shell';
import {
  applyCompleteQuestion,
  buildNewChildProfile,
  CompleteQuestionPayload,
  createInitialEyeCareState,
  dismissEyeCareOverlay,
  getTodayDateKey,
  loadAllProfilesFromStorage,
  openEyeCarePreview,
  removeSingleProfileFromStorage,
  resolveEyeCareThresholdSeconds,
  saveProfileIndexToStorage,
  saveSingleProfileToStorage,
  tickEyeCareTimer,
} from './store';
import {
  ChildProfile,
  GradeId,
  GRADE_META,
  isVehicleGrade,
  JiangsuCityId,
  MistakeRecord,
  WorldProps,
} from './types';

function buildProfileWelcomeText(nickname: string, grade: GradeId): string {
  if (isVehicleGrade(grade)) {
    return `${nickname}小朋友你好！欢迎来到江苏超级工程车战队，我们现在是${GRADE_META[grade].label}工地！`;
  }
  return `${nickname}同学你好！欢迎来到江海少年团${GRADE_META[grade].label}十三城奇遇！`;
}

const App: React.FC = () => {
  const audio = useAudioController();

  const [initialLoaded] = useState(() => loadAllProfilesFromStorage());
  const [profiles, setProfiles] = useState<ChildProfile[]>(initialLoaded.profiles);
  const [activeProfileId, setActiveProfileId] = useState<string>(
    initialLoaded.activeProfileId
  );

  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [parentModalOpen, setParentModalOpen] = useState(false);
  const [activeReviewRecord, setActiveReviewRecord] =
    useState<MistakeRecord | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [eyeCareState, setEyeCareState] = useState(() =>
    createInitialEyeCareState(
      typeof window !== 'undefined'
        ? resolveEyeCareThresholdSeconds(window.location.search)
        : 900
    )
  );

  const activeProfile = useMemo(
    () => profiles.find((p) => p.id === activeProfileId) ?? profiles[0],
    [profiles, activeProfileId]
  );

  const allQuestions = useMemo(
    () => [...K2_QUESTIONS, ...G36_QUESTIONS],
    []
  );

  const toastTimerRef = useRef<number | null>(null);
  const showRewardToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3400);
  }, []);

  const mutateProfileById = useCallback(
    (profileId: string, updater: (prev: ChildProfile) => ChildProfile) => {
      setProfiles((prevList) =>
        prevList.map((p) => {
          if (p.id !== profileId) return p;
          const updated = updater(p);
          saveSingleProfileToStorage(updated);
          return updated;
        })
      );
    },
    []
  );

  // 1-second timer for 15-min gentle eye-care & 60s daily study duration tracking
  const minuteSecondCounterRef = useRef(0);
  const activeProfileIdRef = useRef(activeProfile.id);
  activeProfileIdRef.current = activeProfile.id;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setEyeCareState((prev) => {
        const next = tickEyeCareTimer(prev, 1);
        if (!prev.overlayVisible) {
          minuteSecondCounterRef.current += 1;
          if (minuteSecondCounterRef.current >= 60) {
            minuteSecondCounterRef.current = 0;
            const today = getTodayDateKey();
            mutateProfileById(activeProfileIdRef.current, (prof) => ({
              ...prof,
              dailyMinutes: {
                ...prof.dailyMinutes,
                [today]: (prof.dailyMinutes[today] ?? 0) + 1,
              },
            }));
          }
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [mutateProfileById]);

  // Voice announcement when eye-care reminder triggers automatically
  const prevTriggerCountRef = useRef(eyeCareState.triggerCount);
  useEffect(() => {
    if (eyeCareState.triggerCount > prevTriggerCountRef.current) {
      prevTriggerCountRef.current = eyeCareState.triggerCount;
      audio.playSfx('hint');
      if (isVehicleGrade(activeProfile.activeGrade)) {
        audio.speak(
          `${activeProfile.nickname}小朋友，工程车加油时间到啦！眨眨眼睛十下，喝口温水再继续出发吧！`,
          'zh-CN'
        );
      } else {
        audio.speak(
          `${activeProfile.nickname}同学，连续探索十五分钟啦！请向远处眺望二十秒放松眼睛吧！`,
          'zh-CN'
        );
      }
    }
  }, [
    eyeCareState.triggerCount,
    activeProfile.activeGrade,
    activeProfile.nickname,
    audio,
  ]);

  // Keep audio controller profile context synced on initial load & profile transitions
  const prevSyncedProfileRef = useRef<string | null>(null);
  useEffect(() => {
    if (prevSyncedProfileRef.current !== activeProfile.id) {
      prevSyncedProfileRef.current = activeProfile.id;
      audio.resetForProfile(
        activeProfile.id,
        buildProfileWelcomeText(activeProfile.nickname, activeProfile.activeGrade)
      );
      const scroller = document.getElementById('world-scroll-container');
      if (scroller) scroller.scrollTop = 0;
    }
  }, [
    activeProfile.id,
    activeProfile.nickname,
    activeProfile.activeGrade,
    audio,
  ]);

  const handleSelectProfile = useCallback(
    (profileId: string) => {
      setActiveProfileId(profileId);
      saveProfileIndexToStorage({
        activeProfileId: profileId,
        profileIds: profiles.map((p) => p.id),
      });
      const target = profiles.find((p) => p.id === profileId);
      if (target) {
        prevSyncedProfileRef.current = target.id;
        audio.resetForProfile(
          target.id,
          buildProfileWelcomeText(target.nickname, target.activeGrade)
        );
      }
    },
    [profiles, audio]
  );

  const handleCreateProfile = useCallback(
    (data: { nickname: string; avatar: string; homeGrade: GradeId }) => {
      const created = buildNewChildProfile(data);
      saveSingleProfileToStorage(created);
      setProfiles((prev) => {
        const nextList = [...prev, created];
        saveProfileIndexToStorage({
          activeProfileId: created.id,
          profileIds: nextList.map((p) => p.id),
        });
        return nextList;
      });
      setActiveProfileId(created.id);
      prevSyncedProfileRef.current = created.id;
      audio.resetForProfile(
        created.id,
        buildProfileWelcomeText(created.nickname, created.activeGrade)
      );
      showRewardToast(`🎉 已创建 ${created.nickname} 的专属独立档案！`);
    },
    [audio, showRewardToast]
  );

  const handleUpdateProfile = useCallback(
    (
      profileId: string,
      data: { nickname: string; avatar: string; homeGrade: GradeId }
    ) => {
      mutateProfileById(profileId, (prev) => ({
        ...prev,
        nickname: data.nickname,
        avatar: data.avatar,
        homeGrade: data.homeGrade,
        activeGrade: data.homeGrade,
      }));
      if (profileId === activeProfile.id) {
        audio.resetForProfile(
          profileId,
          buildProfileWelcomeText(data.nickname, data.homeGrade)
        );
      }
      showRewardToast('✅ 档案信息已更新');
    },
    [activeProfile.id, audio, mutateProfileById, showRewardToast]
  );

  const handleDeleteProfile = useCallback(
    (profileId: string) => {
      if (profiles.length <= 1) return;
      removeSingleProfileFromStorage(profileId);
      const remaining = profiles.filter((p) => p.id !== profileId);
      const nextActiveId =
        activeProfileId === profileId ? remaining[0].id : activeProfileId;
      setProfiles(remaining);
      setActiveProfileId(nextActiveId);
      saveProfileIndexToStorage({
        activeProfileId: nextActiveId,
        profileIds: remaining.map((p) => p.id),
      });
      const nextActive = remaining.find((p) => p.id === nextActiveId);
      if (nextActive && nextActiveId !== activeProfileId) {
        prevSyncedProfileRef.current = nextActive.id;
        audio.resetForProfile(
          nextActive.id,
          buildProfileWelcomeText(nextActive.nickname, nextActive.activeGrade)
        );
      }
    },
    [profiles, activeProfileId, audio]
  );

  const handleGradeChange = useCallback(
    (nextGrade: GradeId) => {
      mutateProfileById(activeProfile.id, (prev) => ({
        ...prev,
        activeGrade: nextGrade,
      }));
    },
    [activeProfile.id, mutateProfileById]
  );

  const handleCompleteQuestion = useCallback(
    (result: CompleteQuestionPayload) => {
      let toastText = '';
      const today = getTodayDateKey();

      mutateProfileById(activeProfile.id, (prev) => {
        const outcome = applyCompleteQuestion(prev, result, allQuestions);
        if (outcome.masteredReview) {
          toastText = `🌟 变式一次通关！奖励双倍星星 +${outcome.earnedStars} ⭐（错题已掌握）`;
        } else if (outcome.queuedVariant) {
          toastText = `💪 思考过关 +${outcome.earnedStars} ⭐ · 已生成同考点变式题加入重练本`;
        } else {
          toastText = `🎉 闯关成功 +${outcome.earnedStars} ⭐`;
        }

        const currentMins = outcome.updatedProfile.dailyMinutes[today] ?? 0;
        return {
          ...outcome.updatedProfile,
          dailyMinutes: {
            ...outcome.updatedProfile.dailyMinutes,
            [today]: currentMins === 0 ? 1 : currentMins,
          },
        };
      });

      if (toastText) {
        showRewardToast(toastText);
      }
    },
    [activeProfile.id, allQuestions, mutateProfileById, showRewardToast]
  );

  const handleUnlockVehicle = useCallback(
    (vehicleId: string) => {
      mutateProfileById(activeProfile.id, (prev) =>
        prev.unlockedVehicles.includes(vehicleId)
          ? prev
          : { ...prev, unlockedVehicles: [...prev.unlockedVehicles, vehicleId] }
      );
    },
    [activeProfile.id, mutateProfileById]
  );

  const handleSelectVehicle = useCallback(
    (vehicleId: string) => {
      mutateProfileById(activeProfile.id, (prev) => ({
        ...prev,
        selectedVehicle: vehicleId,
      }));
    },
    [activeProfile.id, mutateProfileById]
  );

  const handleUnlockHero = useCallback(
    (heroId: string) => {
      mutateProfileById(activeProfile.id, (prev) =>
        prev.unlockedHeroes.includes(heroId)
          ? prev
          : { ...prev, unlockedHeroes: [...prev.unlockedHeroes, heroId] }
      );
    },
    [activeProfile.id, mutateProfileById]
  );

  const handleSelectHero = useCallback(
    (heroId: string) => {
      mutateProfileById(activeProfile.id, (prev) => ({
        ...prev,
        selectedHero: heroId,
      }));
    },
    [activeProfile.id, mutateProfileById]
  );

  const handleUnlockCity = useCallback(
    (cityId: JiangsuCityId) => {
      mutateProfileById(activeProfile.id, (prev) =>
        prev.unlockedCities.includes(cityId)
          ? prev
          : { ...prev, unlockedCities: [...prev.unlockedCities, cityId] }
      );
    },
    [activeProfile.id, mutateProfileById]
  );

  const handleStartReviewFromParent = useCallback(
    (profileId: string, record: MistakeRecord) => {
      if (profileId !== activeProfile.id) {
        handleSelectProfile(profileId);
      }
      setParentModalOpen(false);
      setActiveReviewRecord(record);
    },
    [activeProfile.id, handleSelectProfile]
  );

  const currentGrade = activeProfile.activeGrade;
  const vehicleMode = isVehicleGrade(currentGrade);

  const handleGenerateQuestions = useCallback(
    (
      targetGrade: GradeId,
      subject: import('./types').SubjectId,
      count: number,
      cityId?: JiangsuCityId
    ) => {
      if (isVehicleGrade(targetGrade)) {
        return generateK2Questions(targetGrade, subject, count);
      }
      return generateG36Questions(targetGrade, subject, count, cityId);
    },
    []
  );

  const worldProps: WorldProps = {
    profile: activeProfile,
    grade: currentGrade,
    questions: vehicleMode ? K2_QUESTIONS : G36_QUESTIONS,
    cities: JIANGSU_CITIES,
    audio,
    onGradeChange: handleGradeChange,
    onGenerateQuestions: handleGenerateQuestions,
    onCompleteQuestion: handleCompleteQuestion,
    onUnlockVehicle: handleUnlockVehicle,
    onSelectVehicle: handleSelectVehicle,
    onUnlockHero: handleUnlockHero,
    onSelectHero: handleSelectHero,
    onUnlockCity: handleUnlockCity,
    onOpenParentDashboard: () => setParentModalOpen(true),
    onOpenProfileSwitcher: () => setProfileModalOpen(true),
  };

  return (
    <PhoneShell
      grade={currentGrade}
      toastMessage={toastMessage}
      header={
        <TopNavBar
          profile={activeProfile}
          grade={currentGrade}
          audio={audio}
          onGradeChange={handleGradeChange}
          onOpenProfileSwitcher={() => setProfileModalOpen(true)}
          onOpenParentDashboard={() => setParentModalOpen(true)}
        />
      }
      banner={
        <VoiceCompanionBanner
          profileId={activeProfile.id}
          grade={currentGrade}
          nickname={activeProfile.nickname}
          audio={audio}
        />
      }
      overlays={
        <>
          <ProfileSwitcherModal
            open={profileModalOpen}
            profiles={profiles}
            activeProfileId={activeProfile.id}
            audio={audio}
            onClose={() => setProfileModalOpen(false)}
            onSelectProfile={handleSelectProfile}
            onCreateProfile={handleCreateProfile}
            onUpdateProfile={handleUpdateProfile}
            onDeleteProfile={handleDeleteProfile}
          />

          <ParentDashboardModal
            open={parentModalOpen}
            profiles={profiles}
            activeProfileId={activeProfile.id}
            totalVehiclesCount={VEHICLES_CATALOG.length || 7}
            totalCitiesCount={JIANGSU_CITIES.length || 13}
            totalHeroesCount={HEROES_CATALOG.length || 3}
            audio={audio}
            onClose={() => setParentModalOpen(false)}
            onSwitchProfile={handleSelectProfile}
            onStartReviewRecord={handleStartReviewFromParent}
            onPreviewEyeCare={() =>
              setEyeCareState((prev) => openEyeCarePreview(prev))
            }
            onOpenProfileManager={() => setProfileModalOpen(true)}
          />

          <ReviewPracticeModal
            record={activeReviewRecord}
            audio={audio}
            onClose={() => setActiveReviewRecord(null)}
            onCompleteReview={(res) => handleCompleteQuestion(res)}
          />

          <EyeCareOverlay
            open={eyeCareState.overlayVisible}
            grade={currentGrade}
            nickname={activeProfile.nickname}
            audio={audio}
            onDismiss={() =>
              setEyeCareState((prev) => dismissEyeCareOverlay(prev))
            }
          />
        </>
      }
    >
      {vehicleMode ? (
        <VehicleWorld {...worldProps} />
      ) : (
        <HeroWorld {...worldProps} />
      )}
    </PhoneShell>
  );
};

export default App;
