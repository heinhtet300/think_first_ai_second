"use client";

import Link from "next/link";
import {
  Award,
  Brain,
  Check,
  CircleUserRound,
  Crown,
  Flame,
  Home,
  Lightbulb,
  Lock,
  Palette,
  ShieldCheck,
  Sparkles,
  Swords,
  Target,
  TrendingUp,
} from "lucide-react";
import {
  ReactNode,
  useEffect,
  useMemo,
  useState,
} from "react";

type ConfidenceLevel = {
  level: number;
  title: string;
  description: string;
  emoji: string;
};

type AvatarOption = {
  id: string;
  name: string;
  emoji: string;
  cost: number;
};

type AvatarItem = {
  id: string;
  name: string;
  emoji: string;
  cost: number;
  category: "Hat" | "Accessory" | "Background";
};

type Badge = {
  id: string;
  title: string;
  description: string;
  emoji: string;
  unlocked: boolean;
  progress?: number;
};

const MAX_CONFIDENCE_LEVEL = 5;
const CONFIDENCE_PER_LEVEL = 100;

const confidenceLevels: ConfidenceLevel[] = [
  {
    level: 1,
    title: "Emerging Thinker",
    description:
      "Beginning to share ideas and explain simple reasoning.",
    emoji: "🌱",
  },
  {
    level: 2,
    title: "Developing Thinker",
    description:
      "Improving at organising ideas and answering with support.",
    emoji: "💭",
  },
  {
    level: 3,
    title: "Confident Thinker",
    description:
      "Usually explains reasoning clearly and considers alternatives.",
    emoji: "🧠",
  },
  {
    level: 4,
    title: "Independent Thinker",
    description:
      "Evaluates information and develops conclusions independently.",
    emoji: "🚀",
  },
  {
    level: 5,
    title: "Master Thinker",
    description:
      "Communicates strong reasoning and explores multiple perspectives.",
    emoji: "👑",
  },
];

const confidenceActivities = [
  {
    name: "Complete a challenge",
    points: 5,
    description: "Finish all questions in a generated challenge.",
  },
  {
    name: "Explain your reasoning",
    points: 5,
    description: "Give a clear answer before unlocking AI help.",
  },
  {
    name: "Strong reasoning bonus",
    points: 10,
    description: "Give a detailed and well-supported explanation.",
  },
  {
    name: "Explore another perspective",
    points: 5,
    description: "Consider a different possible viewpoint.",
  },
  {
    name: "Complete a teacher room",
    points: 10,
    description: "Finish a challenge assigned by your teacher.",
  },
  {
    name: "Win an arena match",
    points: 15,
    description: "Win a peer reasoning match.",
  },
  {
    name: "Complete a tournament",
    points: 20,
    description: "Finish all rounds of a tournament.",
  },
  {
    name: "Tournament top three",
    points: 25,
    description: "Place among the top three participants.",
  },
];

const avatarOptions: AvatarOption[] = [
  {
    id: "avatar-1",
    name: "Student",
    emoji: "👨🏻",
    cost: 0,
  },
  {
    id: "avatar-2",
    name: "Explorer",
    emoji: "🧑🏻‍🚀",
    cost: 120,
  },
  {
    id: "avatar-3",
    name: "Scholar",
    emoji: "🧑🏻‍🎓",
    cost: 180,
  },
  {
    id: "avatar-4",
    name: "Creator",
    emoji: "🧑🏻‍🎨",
    cost: 240,
  },
];

const avatarItems: AvatarItem[] = [
  {
    id: "item-1",
    name: "Thinking Cap",
    emoji: "🎓",
    cost: 80,
    category: "Hat",
  },
  {
    id: "item-2",
    name: "Golden Crown",
    emoji: "👑",
    cost: 220,
    category: "Hat",
  },
  {
    id: "item-3",
    name: "Smart Glasses",
    emoji: "🤓",
    cost: 140,
    category: "Accessory",
  },
  {
    id: "item-4",
    name: "Idea Badge",
    emoji: "💡",
    cost: 100,
    category: "Accessory",
  },
  {
    id: "item-5",
    name: "Sunrise",
    emoji: "🌅",
    cost: 180,
    category: "Background",
  },
  {
    id: "item-6",
    name: "Galaxy",
    emoji: "🌌",
    cost: 300,
    category: "Background",
  },
];

const badges: Badge[] = [
  {
    id: "badge-1",
    title: "First Thinker",
    description: "Complete your first challenge.",
    emoji: "🌱",
    unlocked: true,
  },
  {
    id: "badge-2",
    title: "Question Explorer",
    description: "Ask 10 thoughtful questions.",
    emoji: "🔎",
    unlocked: true,
  },
  {
    id: "badge-3",
    title: "Different Perspective",
    description: "Explore five different viewpoints.",
    emoji: "🔄",
    unlocked: true,
  },
  {
    id: "badge-4",
    title: "Confident Thinker",
    description: "Reach Confidence Level 3.",
    emoji: "🧠",
    unlocked: true,
  },
  {
    id: "badge-5",
    title: "Independent Thinker",
    description: "Reach Confidence Level 4.",
    emoji: "🚀",
    unlocked: false,
    progress: 72,
  },
  {
    id: "badge-6",
    title: "Master Thinker",
    description: "Reach Confidence Level 5.",
    emoji: "👑",
    unlocked: false,
    progress: 54,
  },
];

export default function ProfilePage() {
  const [xp, setXp] = useState(420);

  const [confidenceLevel, setConfidenceLevel] =
    useState(3);

  const [confidenceProgress, setConfidenceProgress] =
    useState(72);

  const [confidenceHistory, setConfidenceHistory] =
    useState<number[]>([18, 34, 49, 61, 68, 72]);

  const [levelUpMessage, setLevelUpMessage] =
    useState("");

  const [selectedAvatarId, setSelectedAvatarId] =
    useState("avatar-1");

  const [selectedItemId, setSelectedItemId] = useState<
    string | null
  >(null);

  const [ownedAvatarIds, setOwnedAvatarIds] = useState<
    string[]
  >(["avatar-1"]);

  const [ownedItemIds, setOwnedItemIds] = useState<
    string[]
  >([]);

  const [activeCategory, setActiveCategory] = useState<
    "All" | "Hat" | "Accessory" | "Background"
  >("All");

  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const storedProfile = localStorage.getItem(
      "thinkFirstProfile",
    );

    if (storedProfile) {
      try {
        const profile = JSON.parse(storedProfile);

        setXp(profile.xp ?? 420);
        setConfidenceLevel(
          profile.confidenceLevel ?? 3,
        );
        setConfidenceProgress(
          profile.confidenceProgress ?? 72,
        );
        setConfidenceHistory(
          profile.confidenceHistory ?? [
            18, 34, 49, 61, 68, 72,
          ],
        );
        setSelectedAvatarId(
          profile.selectedAvatarId ?? "avatar-1",
        );
        setSelectedItemId(
          profile.selectedItemId ?? null,
        );
        setOwnedAvatarIds(
          profile.ownedAvatarIds ?? ["avatar-1"],
        );
        setOwnedItemIds(profile.ownedItemIds ?? []);
      } catch {
        console.error("Unable to load saved profile.");
      }
    }

    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (!isLoaded) {
      return;
    }

    const profile = {
      xp,
      confidenceLevel,
      confidenceProgress,
      confidenceHistory,
      selectedAvatarId,
      selectedItemId,
      ownedAvatarIds,
      ownedItemIds,
    };

    localStorage.setItem(
      "thinkFirstProfile",
      JSON.stringify(profile),
    );
  }, [
    xp,
    confidenceLevel,
    confidenceProgress,
    confidenceHistory,
    selectedAvatarId,
    selectedItemId,
    ownedAvatarIds,
    ownedItemIds,
    isLoaded,
  ]);

  const currentConfidence =
    confidenceLevels[confidenceLevel - 1];

  const nextConfidence =
    confidenceLevel < MAX_CONFIDENCE_LEVEL
      ? confidenceLevels[confidenceLevel]
      : null;

  const selectedAvatar =
    avatarOptions.find(
      (avatar) => avatar.id === selectedAvatarId,
    ) ?? avatarOptions[0];

  const selectedItem =
    avatarItems.find(
      (item) => item.id === selectedItemId,
    ) ?? null;

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") {
      return avatarItems;
    }

    return avatarItems.filter(
      (item) => item.category === activeCategory,
    );
  }, [activeCategory]);

  const unlockedBadges = badges.filter(
    (badge) => badge.unlocked,
  ).length;

  function addConfidence(points: number) {
    if (points <= 0) {
      return;
    }

    if (
      confidenceLevel === MAX_CONFIDENCE_LEVEL &&
      confidenceProgress === CONFIDENCE_PER_LEVEL
    ) {
      setLevelUpMessage(
        "You have already reached the maximum confidence level.",
      );
      return;
    }

    let newLevel = confidenceLevel;
    let newProgress = confidenceProgress + points;
    let levelsGained = 0;

    while (
      newProgress >= CONFIDENCE_PER_LEVEL &&
      newLevel < MAX_CONFIDENCE_LEVEL
    ) {
      newProgress -= CONFIDENCE_PER_LEVEL;
      newLevel += 1;
      levelsGained += 1;
    }

    if (
      newLevel === MAX_CONFIDENCE_LEVEL &&
      newProgress >= CONFIDENCE_PER_LEVEL
    ) {
      newProgress = CONFIDENCE_PER_LEVEL;
    }

    setConfidenceLevel(newLevel);
    setConfidenceProgress(newProgress);

    setConfidenceHistory((currentHistory) => {
      const updatedHistory = [
        ...currentHistory,
        newProgress,
      ];

      return updatedHistory.slice(-6);
    });

    if (levelsGained > 0) {
      const unlockedLevel =
        confidenceLevels[newLevel - 1];

      setLevelUpMessage(
        `Level up! You reached Level ${newLevel}: ${unlockedLevel.title} ${unlockedLevel.emoji}`,
      );
    } else {
      setLevelUpMessage(
        `You gained ${points} confidence points.`,
      );
    }
  }

  function selectAvatar(avatar: AvatarOption) {
    const isOwned = ownedAvatarIds.includes(avatar.id);

    if (isOwned) {
      setSelectedAvatarId(avatar.id);
      return;
    }

    if (xp < avatar.cost) {
      return;
    }

    setXp((currentXp) => currentXp - avatar.cost);

    setOwnedAvatarIds((currentIds) => [
      ...currentIds,
      avatar.id,
    ]);

    setSelectedAvatarId(avatar.id);
  }

  function selectItem(item: AvatarItem) {
    const isOwned = ownedItemIds.includes(item.id);

    if (isOwned) {
      setSelectedItemId((currentItemId) =>
        currentItemId === item.id ? null : item.id,
      );

      return;
    }

    if (xp < item.cost) {
      return;
    }

    setXp((currentXp) => currentXp - item.cost);

    setOwnedItemIds((currentIds) => [
      ...currentIds,
      item.id,
    ]);

    setSelectedItemId(item.id);
  }

  return (
    <main className="min-h-screen bg-[#FFF9F3] text-[#542B16]">
      <div className="relative min-h-screen overflow-hidden pb-28">
        <div className="pointer-events-none absolute -left-44 -top-44 h-[500px] w-[500px] rounded-full bg-[#F6E8D9]/65 blur-3xl" />

        <div className="pointer-events-none absolute -right-44 top-24 h-[500px] w-[500px] rounded-full bg-[#FFE2D8]/50 blur-3xl" />

        <div className="pointer-events-none absolute bottom-0 left-1/3 h-[420px] w-[420px] rounded-full bg-[#FFF0D4]/55 blur-3xl" />

        <div className="relative z-10">
          <header className="mx-auto flex w-full max-w-6xl items-start justify-between gap-4 px-5 pt-6 sm:px-8 lg:px-12">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#C8663F]">
                Your progress
              </p>

              <h1 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Profile
              </h1>

              <p className="mt-2 max-w-xl text-sm font-medium leading-6 text-[#85736A] sm:text-base">
                Track your confidence level, collect badges
                and customise your avatar.
              </p>
            </div>

            <div className="rounded-2xl border border-[#EEDDD0] bg-white/90 px-4 py-3 shadow-[0_8px_24px_rgba(82,43,22,0.07)]">
              <div className="flex items-center justify-center gap-2">
                <Sparkles
                  size={19}
                  className="text-[#C8663F]"
                />

                <span className="text-xl font-extrabold">
                  {xp}
                </span>
              </div>

              <p className="mt-1 text-[11px] font-bold text-[#89766C]">
                Available XP
              </p>
            </div>
          </header>

          <div className="mx-auto w-full max-w-6xl px-5 pb-8 pt-8 sm:px-8 lg:px-12">
            <section className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
              {/* User overview */}
              <div className="rounded-[30px] border border-[#EEDDD0] bg-white/90 p-6 shadow-[0_12px_32px_rgba(82,43,22,0.07)]">
                <div className="flex flex-col items-center text-center">
                  <div className="relative flex h-36 w-36 items-center justify-center rounded-full border-[6px] border-[#F2D4C1] bg-gradient-to-br from-[#FFE8DC] to-[#FFF7F0] shadow-[0_12px_30px_rgba(112,56,28,0.13)]">
                    {selectedItem?.category ===
                      "Background" && (
                      <span className="absolute inset-0 flex items-center justify-center overflow-hidden rounded-full text-7xl opacity-30">
                        {selectedItem.emoji}
                      </span>
                    )}

                    <span className="relative z-10 text-7xl">
                      {selectedAvatar.emoji}
                    </span>

                    {selectedItem &&
                      selectedItem.category !==
                        "Background" && (
                        <span
                          className={`absolute z-20 text-4xl ${
                            selectedItem.category === "Hat"
                              ? "-top-3"
                              : "bottom-0 right-0"
                          }`}
                        >
                          {selectedItem.emoji}
                        </span>
                      )}

                    <div className="absolute -bottom-2 rounded-full bg-[#864315] px-4 py-1.5 text-xs font-extrabold text-white shadow-md">
                      Confidence Lv. {confidenceLevel}
                    </div>
                  </div>

                  <h2 className="mt-7 text-2xl font-extrabold">
                    Alex Tan
                  </h2>

                  <p className="mt-1 text-sm font-semibold text-[#8A776E]">
                    Secondary 3 Student
                  </p>

                  <div className="mt-5 w-full rounded-2xl bg-[#FFF7F1] p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wide text-[#9A8377]">
                        Confidence level
                      </span>

                      <span className="text-xs font-extrabold">
                        Level {confidenceLevel} of 5
                      </span>
                    </div>

                    <div className="mt-3 h-3 overflow-hidden rounded-full bg-[#EEDFD5]">
                      <div
                        className="h-full rounded-full bg-[#C8663F] transition-all duration-500"
                        style={{
                          width: `${confidenceProgress}%`,
                        }}
                      />
                    </div>

                    <div className="mt-2 flex items-center justify-between text-xs font-semibold text-[#8A776E]">
                      <span>
                        {confidenceProgress} / 100
                      </span>

                      <span>
                        {confidenceLevel ===
                          MAX_CONFIDENCE_LEVEL &&
                        confidenceProgress === 100
                          ? "Maximum level"
                          : `${
                              100 - confidenceProgress
                            } points remaining`}
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 grid w-full grid-cols-3 gap-3">
                    <ProfileStat
                      value="18"
                      label="Challenges"
                    />

                    <ProfileStat
                      value={`${unlockedBadges}`}
                      label="Badges"
                    />

                    <ProfileStat
                      value="7"
                      label="Day streak"
                    />
                  </div>
                </div>
              </div>

              {/* Confidence progress */}
              <div className="rounded-[30px] border border-[#EEDDD0] bg-white/90 p-6 shadow-[0_12px_32px_rgba(82,43,22,0.07)]">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-[#C8663F]">
                      Thinking confidence
                    </p>

                    <h2 className="mt-1 text-2xl font-extrabold">
                      Confidence progress
                    </h2>

                    <p className="mt-2 text-sm font-medium leading-6 text-[#85736A]">
                      Earn confidence points by explaining your
                      ideas, completing challenges and exploring
                      different perspectives.
                    </p>
                  </div>

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFE6DA]">
                    <TrendingUp
                      size={25}
                      className="text-[#C8663F]"
                    />
                  </div>
                </div>

                <div className="mt-7 grid gap-6 md:grid-cols-[190px_1fr]">
                  <div className="flex flex-col items-center justify-center rounded-[26px] bg-[#FFF7F1] p-5">
                    <div
                      className="relative flex h-36 w-36 items-center justify-center rounded-full"
                      style={{
                        background: `conic-gradient(
                          #C8663F ${confidenceProgress}%,
                          #EEDFD5 ${confidenceProgress}% 100%
                        )`,
                      }}
                    >
                      <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-[#FFF9F3] text-center">
                        <span className="text-3xl">
                          {currentConfidence.emoji}
                        </span>

                        <span className="mt-1 text-2xl font-extrabold">
                          {confidenceProgress}
                        </span>

                        <span className="text-[10px] font-bold text-[#8A776E]">
                          out of 100
                        </span>
                      </div>
                    </div>

                    <p className="mt-4 text-xs font-bold uppercase tracking-wide text-[#A08374]">
                      Level {confidenceLevel}
                    </p>

                    <h3 className="mt-1 text-center text-lg font-extrabold">
                      {currentConfidence.title}
                    </h3>
                  </div>

                  <div>
                    <div className="rounded-[26px] border border-[#EFE1D7] bg-[#FFFDFB] p-5">
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#C8663F]">
                        Current ability
                      </p>

                      <p className="mt-3 text-sm font-medium leading-6 text-[#806F67]">
                        {currentConfidence.description}
                      </p>

                      {nextConfidence ? (
                        <div className="mt-5 rounded-2xl bg-[#FFF2E9] p-4">
                          <p className="text-xs font-bold text-[#9A8377]">
                            Next level
                          </p>

                          <p className="mt-1 font-extrabold">
                            {nextConfidence.emoji} Level{" "}
                            {nextConfidence.level}:{" "}
                            {nextConfidence.title}
                          </p>

                          <p className="mt-2 text-xs font-semibold text-[#8A776E]">
                            Earn{" "}
                            {100 - confidenceProgress} more
                            confidence points.
                          </p>
                        </div>
                      ) : (
                        <div className="mt-5 rounded-2xl bg-[#FFF2E9] p-4">
                          <p className="font-extrabold">
                            👑 Maximum level reached
                          </p>

                          <p className="mt-2 text-xs font-semibold text-[#8A776E]">
                            Continue completing challenges to
                            maintain your Master Thinker status.
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="mt-4 rounded-[26px] border border-[#EFE1D7] bg-[#FFFDFB] p-5">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-extrabold">
                          Recent progress
                        </p>

                        <p className="text-xs font-bold text-[#9A8377]">
                          Last 6 updates
                        </p>
                      </div>

                      <div className="mt-5 flex h-32 items-end gap-3">
                        {confidenceHistory.map(
                          (value, index) => (
                            <div
                              key={`${value}-${index}`}
                              className="flex h-full flex-1 flex-col items-center justify-end"
                            >
                              <span className="mb-2 text-[10px] font-extrabold text-[#8B6E60]">
                                {value}
                              </span>

                              <div className="flex h-24 w-full items-end rounded-xl bg-[#F1E5DC] p-1">
                                <div
                                  className="w-full rounded-lg bg-[#C8663F] transition-all"
                                  style={{
                                    height: `${Math.max(
                                      value,
                                      5,
                                    )}%`,
                                  }}
                                />
                              </div>
                            </div>
                          ),
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {levelUpMessage && (
                  <div className="mt-5 flex items-start justify-between gap-4 rounded-2xl border border-[#E8C9B7] bg-[#FFF0E7] p-4">
                    <div className="flex items-start gap-3">
                      <span className="text-xl">🎉</span>

                      <p className="text-sm font-extrabold text-[#91471F]">
                        {levelUpMessage}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setLevelUpMessage("")
                      }
                      className="text-sm font-bold text-[#A27E69]"
                    >
                      ×
                    </button>
                  </div>
                )}
              </div>
            </section>

            {/* Five confidence levels */}
            <section className="mt-7 rounded-[30px] border border-[#EEDDD0] bg-white/90 p-6 shadow-[0_12px_32px_rgba(82,43,22,0.07)]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-[#C8663F]">
                    Growth path
                  </p>

                  <h2 className="mt-1 text-2xl font-extrabold">
                    Five confidence levels
                  </h2>

                  <p className="mt-2 text-sm font-medium text-[#85736A]">
                    Reach 100 points to unlock the next
                    confidence level.
                  </p>
                </div>

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFE6DA]">
                  <Brain
                    size={25}
                    className="text-[#C8663F]"
                  />
                </div>
              </div>

              <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {confidenceLevels.map((item) => {
                  const isCurrent =
                    item.level === confidenceLevel;

                  const isCompleted =
                    item.level < confidenceLevel;

                  const isLocked =
                    item.level > confidenceLevel;

                  return (
                    <article
                      key={item.level}
                      className={`relative rounded-[24px] border p-5 ${
                        isCurrent
                          ? "border-[#C8663F] bg-[#FFF0E7] shadow-sm"
                          : isCompleted
                            ? "border-[#D8E5D4] bg-[#F5FAF2]"
                            : "border-[#E7DED8] bg-[#F8F5F3]"
                      }`}
                    >
                      {isCurrent && (
                        <span className="absolute right-3 top-3 rounded-full bg-[#C8663F] px-2.5 py-1 text-[9px] font-extrabold uppercase text-white">
                          Current
                        </span>
                      )}

                      {isCompleted && (
                        <span className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-[#66845E] text-white">
                          <Check size={14} />
                        </span>
                      )}

                      {isLocked && (
                        <Lock
                          size={15}
                          className="absolute right-4 top-4 text-[#A39187]"
                        />
                      )}

                      <div
                        className={`flex h-14 w-14 items-center justify-center rounded-2xl text-3xl ${
                          isLocked
                            ? "bg-[#EAE4E0] grayscale"
                            : "bg-white shadow-sm"
                        }`}
                      >
                        {item.emoji}
                      </div>

                      <p className="mt-4 text-xs font-bold uppercase tracking-wide text-[#A08374]">
                        Level {item.level}
                      </p>

                      <h3 className="mt-1 font-extrabold">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-xs font-medium leading-5 text-[#85736A]">
                        {item.description}
                      </p>
                    </article>
                  );
                })}
              </div>
            </section>

            {/* Demo confidence activities */}
            <section className="mt-7 rounded-[30px] border border-[#EEDDD0] bg-white/90 p-6 shadow-[0_12px_32px_rgba(82,43,22,0.07)]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-[#C8663F]">
                    Confidence points
                  </p>

                  <h2 className="mt-1 text-2xl font-extrabold">
                    How confidence grows
                  </h2>

                  <p className="mt-2 text-sm font-medium leading-6 text-[#85736A]">
                    These buttons simulate activities for your
                    current prototype.
                  </p>
                </div>

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFE6DA]">
                  <Lightbulb
                    size={25}
                    className="text-[#C8663F]"
                  />
                </div>
              </div>

              <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {confidenceActivities.map((activity) => (
                  <article
                    key={activity.name}
                    className="flex flex-col rounded-[22px] border border-[#EADCD1] bg-[#FFFDFB] p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-sm font-extrabold">
                        {activity.name}
                      </h3>

                      <span className="shrink-0 rounded-full bg-[#FFE6DA] px-2.5 py-1 text-[10px] font-extrabold text-[#A6532C]">
                        +{activity.points}
                      </span>
                    </div>

                    <p className="mt-2 flex-1 text-xs font-medium leading-5 text-[#85736A]">
                      {activity.description}
                    </p>

                    <button
                      type="button"
                      onClick={() =>
                        addConfidence(activity.points)
                      }
                      className="mt-4 rounded-xl bg-[#864315] px-3 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#72370F]"
                    >
                      Simulate activity
                    </button>
                  </article>
                ))}
              </div>
            </section>

            {/* Badges */}
            <section className="mt-7 rounded-[30px] border border-[#EEDDD0] bg-white/90 p-6 shadow-[0_12px_32px_rgba(82,43,22,0.07)]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-[#C8663F]">
                    Achievements
                  </p>

                  <h2 className="mt-1 text-2xl font-extrabold">
                    Your badges
                  </h2>

                  <p className="mt-2 text-sm font-medium text-[#85736A]">
                    {unlockedBadges} of {badges.length}{" "}
                    badges unlocked
                  </p>
                </div>

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFE6DA]">
                  <Award
                    size={25}
                    className="text-[#C8663F]"
                  />
                </div>
              </div>

              <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {badges.map((badge) => (
                  <BadgeCard
                    key={badge.id}
                    badge={badge}
                  />
                ))}
              </div>
            </section>

            {/* Avatar customisation */}
            <section className="mt-7 rounded-[30px] border border-[#EEDDD0] bg-white/90 p-6 shadow-[0_12px_32px_rgba(82,43,22,0.07)]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-[#C8663F]">
                    Spend your XP
                  </p>

                  <h2 className="mt-1 text-2xl font-extrabold">
                    Avatar customisation
                  </h2>

                  <p className="mt-2 text-sm font-medium leading-6 text-[#85736A]">
                    Unlock avatars and accessories using the XP
                    earned from challenges and tournaments.
                  </p>
                </div>

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFE6DA]">
                  <Palette
                    size={25}
                    className="text-[#C8663F]"
                  />
                </div>
              </div>

              <div className="mt-7">
                <h3 className="text-sm font-extrabold">
                  Choose your avatar
                </h3>

                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {avatarOptions.map((avatar) => {
                    const isOwned =
                      ownedAvatarIds.includes(avatar.id);

                    const isSelected =
                      selectedAvatarId === avatar.id;

                    const canAfford =
                      xp >= avatar.cost;

                    return (
                      <button
                        key={avatar.id}
                        type="button"
                        onClick={() =>
                          selectAvatar(avatar)
                        }
                        className={`relative rounded-[24px] border p-4 text-center transition ${
                          isSelected
                            ? "border-[#C8663F] bg-[#FFF0E7]"
                            : "border-[#EADCD1] bg-[#FFFDFB] hover:bg-[#FFF7F1]"
                        }`}
                      >
                        {isSelected && (
                          <span className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-[#C8663F] text-white">
                            <Check size={14} />
                          </span>
                        )}

                        {!isOwned && !canAfford && (
                          <Lock
                            size={16}
                            className="absolute right-3 top-3 text-[#9A867B]"
                          />
                        )}

                        <div className="text-5xl">
                          {avatar.emoji}
                        </div>

                        <p className="mt-3 text-sm font-extrabold">
                          {avatar.name}
                        </p>

                        <p
                          className={`mt-1 text-xs font-bold ${
                            isOwned
                              ? "text-[#5D7A55]"
                              : canAfford
                                ? "text-[#B65B36]"
                                : "text-[#A19087]"
                          }`}
                        >
                          {isOwned
                            ? "Owned"
                            : `${avatar.cost} XP`}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="text-sm font-extrabold">
                    Customisation items
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        "All",
                        "Hat",
                        "Accessory",
                        "Background",
                      ] as const
                    ).map((category) => (
                      <button
                        key={category}
                        type="button"
                        onClick={() =>
                          setActiveCategory(category)
                        }
                        className={`rounded-full px-4 py-2 text-xs font-extrabold transition ${
                          activeCategory === category
                            ? "bg-[#864315] text-white"
                            : "bg-[#F6E8DE] text-[#806C61]"
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                  {filteredItems.map((item) => {
                    const isOwned =
                      ownedItemIds.includes(item.id);

                    const isSelected =
                      selectedItemId === item.id;

                    const canAfford = xp >= item.cost;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => selectItem(item)}
                        className={`relative rounded-[22px] border p-4 text-center transition ${
                          isSelected
                            ? "border-[#C8663F] bg-[#FFF0E7]"
                            : "border-[#EADCD1] bg-[#FFFDFB] hover:bg-[#FFF7F1]"
                        }`}
                      >
                        {isSelected && (
                          <span className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#C8663F] text-white">
                            <Check size={13} />
                          </span>
                        )}

                        {!isOwned && !canAfford && (
                          <Lock
                            size={15}
                            className="absolute right-3 top-3 text-[#9A867B]"
                          />
                        )}

                        <div className="text-4xl">
                          {item.emoji}
                        </div>

                        <p className="mt-3 text-xs font-extrabold">
                          {item.name}
                        </p>

                        <p className="mt-1 text-[11px] font-bold text-[#9A867B]">
                          {isOwned
                            ? "Owned"
                            : `${item.cost} XP`}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {selectedItem && (
                  <div className="mt-5 flex items-center justify-between gap-4 rounded-2xl border border-[#EFD7C7] bg-[#FFF7F1] px-4 py-3">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-[#A08374]">
                        Currently equipped
                      </p>

                      <p className="mt-1 text-sm font-extrabold">
                        {selectedItem.emoji}{" "}
                        {selectedItem.name}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setSelectedItemId(null)
                      }
                      className="rounded-xl bg-white px-4 py-2 text-xs font-extrabold text-[#98502E] shadow-sm"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>
            </section>
          </div>
        </div>

        {/* Same navigation icons as other pages */}
        <nav className="fixed bottom-0 left-0 right-0 z-40 h-[78px] border-t border-[#EFE2D8] bg-[#FFFDFB]/95 backdrop-blur-xl">
          <div className="mx-auto grid h-full w-full max-w-4xl grid-cols-4 px-2">
            <NavItem
              href="/"
              icon={<Home size={25} />}
              label="Home"
            />

            <NavItem
              href="/arena"
              icon={<Swords size={25} />}
              label="Arena"
            />

            <NavItem
              href="/challenges"
              icon={<Target size={25} />}
              label="Challenges"
            />

            <NavItem
              href="/profile"
              icon={<CircleUserRound size={25} />}
              label="Profile"
              active
            />
          </div>
        </nav>
      </div>
    </main>
  );
}

function ProfileStat({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  return (
    <div className="rounded-2xl bg-[#FFF7F1] p-3 text-center">
      <p className="text-lg font-extrabold">{value}</p>

      <p className="mt-1 text-[10px] font-bold text-[#8D7B72]">
        {label}
      </p>
    </div>
  );
}

function BadgeCard({ badge }: { badge: Badge }) {
  return (
    <article
      className={`relative rounded-[24px] border p-5 ${
        badge.unlocked
          ? "border-[#E9D9CC] bg-[#FFFDFB]"
          : "border-[#E5DED9] bg-[#F6F2EF]"
      }`}
    >
      {!badge.unlocked && (
        <div className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#9A8A81] shadow-sm">
          <Lock size={15} />
        </div>
      )}

      <div
        className={`flex h-14 w-14 items-center justify-center rounded-2xl text-3xl ${
          badge.unlocked
            ? "bg-[#FFE8DC]"
            : "bg-[#EAE4E0] grayscale"
        }`}
      >
        {badge.emoji}
      </div>

      <h3
        className={`mt-4 font-extrabold ${
          badge.unlocked
            ? "text-[#542B16]"
            : "text-[#8F837D]"
        }`}
      >
        {badge.title}
      </h3>

      <p className="mt-1 text-sm font-medium leading-5 text-[#8A776E]">
        {badge.description}
      </p>

      {badge.unlocked ? (
        <div className="mt-4 flex items-center gap-2 text-xs font-extrabold text-[#5E7D58]">
          <Check size={15} />
          Unlocked
        </div>
      ) : (
        <div className="mt-4">
          <div className="flex items-center justify-between text-[11px] font-bold text-[#918078]">
            <span>Progress</span>
            <span>{badge.progress ?? 0}%</span>
          </div>

          <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#DDD6D1]">
            <div
              className="h-full rounded-full bg-[#B99B8B]"
              style={{
                width: `${badge.progress ?? 0}%`,
              }}
            />
          </div>
        </div>
      )}
    </article>
  );
}

function NavItem({
  href,
  icon,
  label,
  active = false,
}: {
  href: string;
  icon: ReactNode;
  label: string;
  active?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`relative flex flex-col items-center justify-center gap-1 transition ${
        active
          ? "text-[#934B20]"
          : "text-[#88776F] hover:text-[#9A4E28]"
      }`}
    >
      {active && (
        <span className="absolute top-0 h-[3px] w-16 rounded-full bg-[#8B4518]" />
      )}

      {icon}

      <span
        className={`text-[11px] ${
          active ? "font-bold" : "font-semibold"
        }`}
      >
        {label}
      </span>
    </Link>
  );
}