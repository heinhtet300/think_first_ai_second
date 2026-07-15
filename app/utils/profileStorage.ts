export const PROFILE_STORAGE_KEY = "thinkFirstProfile";

export const MAX_CONFIDENCE_LEVEL = 5;
export const CONFIDENCE_PER_LEVEL = 100;

export type SavedProfile = {
  xp: number;
  confidenceLevel: number;
  confidenceProgress: number;
  confidenceHistory: number[];
  selectedAvatarId: string;
  selectedItemId: string | null;
  ownedAvatarIds: string[];
  ownedItemIds: string[];
  completedChallenges: number;
  arenaWins: number;
};

export const defaultProfile: SavedProfile = {
  xp: 420,
  confidenceLevel: 1,
  confidenceProgress: 0,
  confidenceHistory: [0, 0, 0, 0, 0, 0],
  selectedAvatarId: "avatar-1",
  selectedItemId: null,
  ownedAvatarIds: ["avatar-1"],
  ownedItemIds: [],
  completedChallenges: 0,
  arenaWins: 0,
};

export function loadProfile(): SavedProfile {
  if (typeof window === "undefined") {
    return defaultProfile;
  }

  const storedProfile = localStorage.getItem(
    PROFILE_STORAGE_KEY,
  );

  if (!storedProfile) {
    return defaultProfile;
  }

  try {
    return {
      ...defaultProfile,
      ...JSON.parse(storedProfile),
    };
  } catch {
    return defaultProfile;
  }
}

export function saveProfile(profile: SavedProfile) {
  if (typeof window === "undefined") {
    return;
  }

  localStorage.setItem(
    PROFILE_STORAGE_KEY,
    JSON.stringify(profile),
  );

  window.dispatchEvent(
    new CustomEvent("thinkFirstProfileUpdated", {
      detail: profile,
    }),
  );
}

export function addConfidencePoints(
  profile: SavedProfile,
  points: number,
) {
  let newLevel = profile.confidenceLevel;
  let newProgress =
    profile.confidenceProgress + points;
  let levelledUp = false;

  while (
    newProgress >= CONFIDENCE_PER_LEVEL &&
    newLevel < MAX_CONFIDENCE_LEVEL
  ) {
    newProgress -= CONFIDENCE_PER_LEVEL;
    newLevel += 1;
    levelledUp = true;
  }

  if (
    newLevel === MAX_CONFIDENCE_LEVEL &&
    newProgress >= CONFIDENCE_PER_LEVEL
  ) {
    newProgress = CONFIDENCE_PER_LEVEL;
  }

  const updatedHistory = [
    ...profile.confidenceHistory,
    newProgress,
  ].slice(-6);

  return {
    profile: {
      ...profile,
      confidenceLevel: newLevel,
      confidenceProgress: newProgress,
      confidenceHistory: updatedHistory,
    },
    levelledUp,
  };
}

export function rewardStudent({
  xpReward,
  confidenceReward,
  challengeCompleted = false,
  arenaWin = false,
}: {
  xpReward: number;
  confidenceReward: number;
  challengeCompleted?: boolean;
  arenaWin?: boolean;
}) {
  const currentProfile = loadProfile();

  const confidenceResult = addConfidencePoints(
    currentProfile,
    confidenceReward,
  );

  const updatedProfile: SavedProfile = {
    ...confidenceResult.profile,
    xp: confidenceResult.profile.xp + xpReward,
    completedChallenges:
      confidenceResult.profile.completedChallenges +
      (challengeCompleted ? 1 : 0),
    arenaWins:
      confidenceResult.profile.arenaWins +
      (arenaWin ? 1 : 0),
  };

  saveProfile(updatedProfile);

  return {
    updatedProfile,
    levelledUp: confidenceResult.levelledUp,
  };
}