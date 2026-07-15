"use client";

import Link from "next/link";
import {
  Brain,
  CalendarDays,
  CheckCircle2,
  CircleUserRound,
  Clock3,
  Flame,
  Home,
  Radio,
  Rocket,
  Swords,
  Target,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import { useState } from "react";

type ArenaTab = "live" | "history";

type LiveArena = {
  id: number;
  emoji: string;
  category: string;
  title: string;
  participants: number;
  maxParticipants: number;
  questions: number;
  timeLeft: string;
  reward: number;
  accent: string;
  softBackground: string;
};

type UpcomingArena = {
  id: number;
  emoji: string;
  category: string;
  title: string;
  scheduledTime: string;
  startsIn: string;
};

type HistoryArena = {
  id: number;
  emoji: string;
  title: string;
  date: string;
  result: string;
  points: number;
};

const liveArenas: LiveArena[] = [
  {
    id: 1,
    emoji: "🌍",
    category: "Real-life Challenge",
    title: "Should Singapore ban smoking?",
    participants: 8,
    maxParticipants: 10,
    questions: 9,
    timeLeft: "05:34",
    reward: 30,
    accent: "#9A4E28",
    softBackground: "#F8E5D4",
  },
  {
    id: 2,
    emoji: "📚",
    category: "School Challenge",
    title: "Is homework really necessary?",
    participants: 6,
    maxParticipants: 10,
    questions: 9,
    timeLeft: "07:12",
    reward: 30,
    accent: "#C8663F",
    softBackground: "#FCE1D8",
  },
  {
    id: 3,
    emoji: "💡",
    category: "Quick Thinking Quiz",
    title: "General Knowledge Showdown!",
    participants: 7,
    maxParticipants: 10,
    questions: 10,
    timeLeft: "03:45",
    reward: 20,
    accent: "#D59028",
    softBackground: "#FFF0CF",
  },
];

const upcomingArenas: UpcomingArena[] = [
  {
    id: 1,
    emoji: "🤖",
    category: "Technology & Society",
    title: "Is AI making us smarter or lazier?",
    scheduledTime: "Today, 7:00 PM",
    startsIn: "1h 18m",
  },
  {
    id: 2,
    emoji: "🌱",
    category: "Environment Challenge",
    title: "Can we live comfortably with zero carbon?",
    scheduledTime: "Today, 9:00 PM",
    startsIn: "3h 18m",
  },
  {
    id: 3,
    emoji: "🏫",
    category: "Education Debate",
    title: "Should students choose all their own subjects?",
    scheduledTime: "Tomorrow, 5:00 PM",
    startsIn: "Tomorrow",
  },
];

const historyArenas: HistoryArena[] = [
  {
    id: 1,
    emoji: "🤖",
    title: "Should students use AI for homework?",
    date: "12 July 2026",
    result: "2nd place",
    points: 30,
  },
  {
    id: 2,
    emoji: "📱",
    title: "Is social media helping young people?",
    date: "9 July 2026",
    result: "Top 3",
    points: 30,
  },
  {
    id: 3,
    emoji: "👕",
    title: "Should school uniforms be compulsory?",
    date: "5 July 2026",
    result: "Completed",
    points: 20,
  },
];

export default function ArenaPage() {
  const [activeTab, setActiveTab] = useState<ArenaTab>("live");
  const [joiningRoomId, setJoiningRoomId] = useState<number | null>(
    null,
  );
  const [joinedRoomIds, setJoinedRoomIds] = useState<number[]>([]);

  function handleJoinArena(roomId: number) {
    if (joinedRoomIds.includes(roomId)) {
      return;
    }

    setJoiningRoomId(roomId);

    window.setTimeout(() => {
      setJoinedRoomIds((currentRooms) => [
        ...currentRooms,
        roomId,
      ]);
      setJoiningRoomId(null);
    }, 700);
  }

  return (
    <main className="min-h-screen bg-[#FFF9F3] text-[#542B16]">
      <div className="relative min-h-screen w-full overflow-hidden bg-[#FFF9F3]">
        {/* Decorative background */}
        <div className="pointer-events-none absolute -left-48 -top-48 h-[550px] w-[550px] rounded-full bg-[#F6E6D6]/60 blur-3xl" />

        <div className="pointer-events-none absolute -right-40 top-24 h-[500px] w-[500px] rounded-full bg-[#FFE1D7]/50 blur-3xl" />

        <div className="pointer-events-none absolute bottom-0 left-1/3 h-[450px] w-[450px] rounded-full bg-[#FFF0D3]/50 blur-3xl" />

        <div className="relative z-10 min-h-screen pb-28">
          {/* Header */}
          <header className="mx-auto flex w-full max-w-6xl items-start justify-between px-5 pt-6 sm:px-8 lg:px-12">
            <div>
              <div className="flex items-center gap-2">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F5DDD0] shadow-sm">
                  <Swords
                    size={24}
                    className="text-[#A6532C]"
                  />
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.17em] text-[#C76A47]">
                    Think together
                  </p>

                  <h1 className="text-2xl font-extrabold tracking-tight text-[#542B16] sm:text-3xl">
                    Peer Arena
                  </h1>
                </div>
              </div>

              <p className="mt-3 max-w-lg text-sm font-medium leading-6 text-[#85736A] sm:text-base">
                Join quick challenges, share your reasoning and
                learn from how other students think.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden rounded-2xl border border-[#F0DFD2] bg-white/90 px-4 py-3 text-center shadow-[0_8px_24px_rgba(82,43,22,0.08)] sm:block">
                <div className="flex items-center justify-center gap-1.5">
                  <Flame
                    size={21}
                    fill="#FF7458"
                    className="text-[#FF7458]"
                  />

                  <span className="text-xl font-extrabold text-[#C8663F]">
                    7
                  </span>
                </div>

                <p className="mt-1 text-[11px] font-semibold text-[#74635C]">
                  Day streak
                </p>
              </div>

              <Link
                href="/profile"
                aria-label="Open profile"
                className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F7DDCA] shadow-[0_8px_24px_rgba(82,43,22,0.1)] transition hover:scale-105"
              >
                <span className="text-3xl">👨🏻</span>
              </Link>
            </div>
          </header>

          {/* Arena summary */}
          <section className="mx-auto mt-7 w-full max-w-6xl px-5 sm:px-8 lg:px-12">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-[24px] border border-[#F0DFD1] bg-white/90 p-4 shadow-[0_8px_24px_rgba(82,43,22,0.07)]">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFE2D8]">
                    <Trophy
                      size={23}
                      className="text-[#C8663F]"
                    />
                  </div>

                  <div>
                    <p className="text-2xl font-extrabold text-[#542B16]">
                      180
                    </p>
                    <p className="text-xs font-semibold text-[#8A776E]">
                      Arena XP earned
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-[24px] border border-[#F0DFD1] bg-white/90 p-4 shadow-[0_8px_24px_rgba(82,43,22,0.07)]">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFF0CF]">
                    <Zap
                      size={23}
                      className="text-[#D59028]"
                    />
                  </div>

                  <div>
                    <p className="text-2xl font-extrabold text-[#542B16]">
                      6
                    </p>
                    <p className="text-xs font-semibold text-[#8A776E]">
                      Arenas completed
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-[24px] border border-[#F0DFD1] bg-white/90 p-4 shadow-[0_8px_24px_rgba(82,43,22,0.07)]">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F8E5D4]">
                    <Users
                      size={23}
                      className="text-[#9A4E28]"
                    />
                  </div>

                  <div>
                    <p className="text-2xl font-extrabold text-[#542B16]">
                      Top 12%
                    </p>
                    <p className="text-xs font-semibold text-[#8A776E]">
                      Weekly ranking
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Tab selector */}
          <section className="mx-auto mt-7 w-full max-w-6xl px-5 sm:px-8 lg:px-12">
            <div className="inline-flex rounded-2xl border border-[#EFDFD3] bg-[#F9EEE5] p-1.5">
              <button
                type="button"
                onClick={() => setActiveTab("live")}
                className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition ${
                  activeTab === "live"
                    ? "bg-white text-[#9A4E28] shadow-sm"
                    : "text-[#8C776D] hover:text-[#9A4E28]"
                }`}
              >
                <Radio size={17} />
                Live & Upcoming
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("history")}
                className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition ${
                  activeTab === "history"
                    ? "bg-white text-[#9A4E28] shadow-sm"
                    : "text-[#8C776D] hover:text-[#9A4E28]"
                }`}
              >
                <Clock3 size={17} />
                History
              </button>
            </div>
          </section>

          {activeTab === "live" && (
            <>
              {/* Live arenas */}
              <section className="mx-auto mt-8 w-full max-w-6xl px-5 sm:px-8 lg:px-12">
                <div className="mb-4 flex items-end justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="relative flex h-3 w-3">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E56F50] opacity-60" />
                        <span className="relative inline-flex h-3 w-3 rounded-full bg-[#D85D40]" />
                      </span>

                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C8663F]">
                        Happening now
                      </p>
                    </div>

                    <h2 className="mt-1 text-xl font-extrabold text-[#542B16] sm:text-2xl">
                      Live arenas
                    </h2>
                  </div>

                  <p className="text-xs font-semibold text-[#8A776E]">
                    3 rooms available
                  </p>
                </div>

                <div className="grid gap-5 lg:grid-cols-3">
                  {liveArenas.map((arena) => {
                    const hasJoined = joinedRoomIds.includes(
                      arena.id,
                    );
                    const isJoining =
                      joiningRoomId === arena.id;

                    return (
                      <article
                        key={arena.id}
                        className="group overflow-hidden rounded-[28px] border border-[#EFDFD2] bg-white shadow-[0_12px_32px_rgba(82,43,22,0.08)] transition hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(82,43,22,0.12)]"
                      >
                        <div
                          className="p-5"
                          style={{
                            background: `linear-gradient(145deg, ${arena.softBackground}, #FFFDFB)`,
                          }}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div
                              className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-3xl shadow-sm"
                              aria-hidden="true"
                            >
                              {arena.emoji}
                            </div>

                            <div className="flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-[#765D51] shadow-sm">
                              <Users size={14} />
                              {arena.participants}/
                              {arena.maxParticipants}
                            </div>
                          </div>

                          <p
                            className="mt-5 text-xs font-extrabold uppercase tracking-[0.13em]"
                            style={{ color: arena.accent }}
                          >
                            {arena.category}
                          </p>

                          <h3 className="mt-2 min-h-[56px] text-xl font-extrabold leading-7 text-[#542B16]">
                            {arena.title}
                          </h3>
                        </div>

                        <div className="p-5">
                          <div className="grid grid-cols-3 gap-2">
                            <div className="rounded-2xl bg-[#FFF7F1] p-2.5 text-center">
                              <Brain
                                size={17}
                                className="mx-auto text-[#C8663F]"
                              />
                              <p className="mt-1 text-sm font-extrabold text-[#542B16]">
                                {arena.questions}
                              </p>
                              <p className="text-[10px] font-semibold text-[#968078]">
                                Questions
                              </p>
                            </div>

                            <div className="rounded-2xl bg-[#FFF7F1] p-2.5 text-center">
                              <Clock3
                                size={17}
                                className="mx-auto text-[#C8663F]"
                              />
                              <p className="mt-1 text-sm font-extrabold text-[#542B16]">
                                {arena.timeLeft}
                              </p>
                              <p className="text-[10px] font-semibold text-[#968078]">
                                Time left
                              </p>
                            </div>

                            <div className="rounded-2xl bg-[#FFF7F1] p-2.5 text-center">
                              <Trophy
                                size={17}
                                className="mx-auto text-[#D59028]"
                              />
                              <p className="mt-1 text-sm font-extrabold text-[#542B16]">
                                +{arena.reward}
                              </p>
                              <p className="text-[10px] font-semibold text-[#968078]">
                                XP reward
                              </p>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              handleJoinArena(arena.id)
                            }
                            disabled={
                              hasJoined ||
                              isJoining ||
                              joiningRoomId !== null
                            }
                            className={`mt-4 flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3.5 text-sm font-extrabold transition ${
                              hasJoined
                                ? "bg-[#E9F3E8] text-[#52734E]"
                                : "bg-[#864315] text-white shadow-[0_8px_18px_rgba(120,58,19,0.22)] hover:bg-[#71370F] active:scale-[0.98]"
                            } disabled:cursor-not-allowed disabled:opacity-70`}
                          >
                            {hasJoined ? (
                              <>
                                <CheckCircle2 size={19} />
                                Joined
                              </>
                            ) : isJoining ? (
                              <>
                                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                                Joining...
                              </>
                            ) : (
                              <>
                                <Swords size={18} />
                                Join arena
                              </>
                            )}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>

              {/* Upcoming */}
              <section className="mx-auto mt-10 w-full max-w-6xl px-5 pb-8 sm:px-8 lg:px-12">
                <div className="mb-4">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C8663F]">
                    Plan ahead
                  </p>

                  <h2 className="mt-1 text-xl font-extrabold text-[#542B16] sm:text-2xl">
                    Upcoming arenas
                  </h2>
                </div>

                <div className="grid gap-4 lg:grid-cols-3">
                  {upcomingArenas.map((arena) => (
                    <article
                      key={arena.id}
                      className="flex items-center gap-4 rounded-[24px] border border-[#EFDFD2] bg-white/90 p-4 shadow-[0_8px_24px_rgba(82,43,22,0.06)]"
                    >
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#F9E9DB] text-3xl">
                        {arena.emoji}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-bold text-[#C8663F]">
                          {arena.category}
                        </p>

                        <h3 className="mt-1 line-clamp-2 font-extrabold leading-5 text-[#542B16]">
                          {arena.title}
                        </h3>

                        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold text-[#8D786F]">
                          <span className="flex items-center gap-1">
                            <CalendarDays size={13} />
                            {arena.scheduledTime}
                          </span>

                          <span className="flex items-center gap-1 text-[#A6532C]">
                            <Clock3 size={13} />
                            {arena.startsIn}
                          </span>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            </>
          )}

          {activeTab === "history" && (
            <section className="mx-auto mt-8 w-full max-w-6xl px-5 pb-8 sm:px-8 lg:px-12">
              <div className="mb-5">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C8663F]">
                  Your progress
                </p>

                <h2 className="mt-1 text-xl font-extrabold text-[#542B16] sm:text-2xl">
                  Previous arenas
                </h2>
              </div>

              <div className="space-y-4">
                {historyArenas.map((arena) => (
                  <article
                    key={arena.id}
                    className="flex flex-col gap-4 rounded-[25px] border border-[#EFDFD2] bg-white/90 p-5 shadow-[0_8px_24px_rgba(82,43,22,0.06)] sm:flex-row sm:items-center"
                  >
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#F9E9DB] text-3xl">
                      {arena.emoji}
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="font-extrabold text-[#542B16]">
                        {arena.title}
                      </h3>

                      <p className="mt-1 text-sm font-medium text-[#8A776E]">
                        {arena.date}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-4 sm:justify-end">
                      <div className="text-right">
                        <p className="text-sm font-extrabold text-[#A6532C]">
                          {arena.result}
                        </p>

                        <p className="mt-1 flex items-center justify-end gap-1 text-xs font-bold text-[#D59028]">
                          <Trophy size={14} />
                          +{arena.points} XP
                        </p>
                      </div>

                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EAF3E8]">
                        <CheckCircle2
                          size={21}
                          className="text-[#5C7C55]"
                        />
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Bottom navigation */}
        <nav className="fixed bottom-0 left-0 right-0 z-40 h-[78px] border-t border-[#EFE2D8] bg-[#FFFDFB]/95 backdrop-blur-xl">
          <div className="mx-auto grid h-full w-full max-w-4xl grid-cols-4 px-2">
            <Link
              href="/"
              className="flex flex-col items-center justify-center gap-1 text-[#88776F] transition hover:text-[#9A4E28]"
            >
              <Home size={25} />

              <span className="text-[11px] font-semibold">
                Home
              </span>
            </Link>

            <Link
              href="/arena"
              className="relative flex flex-col items-center justify-center gap-1 text-[#934B20]"
            >
              <span className="absolute top-0 h-[3px] w-16 rounded-full bg-[#8B4518]" />

              <Swords size={25} />

              <span className="text-[11px] font-bold">
                Arena
              </span>
            </Link>

            <Link
              href="/challenges"
              className="flex flex-col items-center justify-center gap-1 text-[#88776F] transition hover:text-[#9A4E28]"
            >
              <Target size={25} />

              <span className="text-[11px] font-semibold">
                Challenges
              </span>
            </Link>

            <Link
              href="/profile"
              className="flex flex-col items-center justify-center gap-1 text-[#88776F] transition hover:text-[#9A4E28]"
            >
              <CircleUserRound size={25} />

              <span className="text-[11px] font-semibold">
                Profile
              </span>
            </Link>
          </div>
        </nav>
      </div>
    </main>
  );
}