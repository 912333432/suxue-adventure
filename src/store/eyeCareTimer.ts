export const DEFAULT_EYECARE_SECONDS = 900; // 15 minutes

export interface EyeCareState {
  elapsedSeconds: number;
  thresholdSeconds: number;
  overlayVisible: boolean;
  triggerCount: number;
}

export function resolveEyeCareThresholdSeconds(search = ''): number {
  try {
    const params = new URLSearchParams(search);
    const raw = params.get('eyecareSeconds');
    if (raw !== null) {
      const parsed = Number(raw);
      if (Number.isFinite(parsed) && parsed > 0) {
        return Math.max(1, Math.floor(parsed));
      }
    }
  } catch {
    // Fallback to default 900s
  }
  return DEFAULT_EYECARE_SECONDS;
}

export function createInitialEyeCareState(
  thresholdSeconds = DEFAULT_EYECARE_SECONDS
): EyeCareState {
  return {
    elapsedSeconds: 0,
    thresholdSeconds: Math.max(1, thresholdSeconds),
    overlayVisible: false,
    triggerCount: 0,
  };
}

export function tickEyeCareTimer(
  state: EyeCareState,
  deltaSeconds = 1
): EyeCareState {
  if (state.overlayVisible || deltaSeconds <= 0) {
    return state;
  }
  const nextElapsed = state.elapsedSeconds + deltaSeconds;
  if (nextElapsed >= state.thresholdSeconds) {
    return {
      ...state,
      elapsedSeconds: 0,
      overlayVisible: true,
      triggerCount: state.triggerCount + 1,
    };
  }
  return {
    ...state,
    elapsedSeconds: nextElapsed,
  };
}

export function openEyeCarePreview(state: EyeCareState): EyeCareState {
  return {
    ...state,
    overlayVisible: true,
  };
}

export function dismissEyeCareOverlay(state: EyeCareState): EyeCareState {
  return {
    ...state,
    elapsedSeconds: 0,
    overlayVisible: false,
  };
}
