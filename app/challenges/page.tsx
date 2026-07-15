"use client";

import { rewardStudent } from "../utils/profileStorage";
import Link from "next/link";
import {
  Brain,
  CircleUserRound,
  DoorOpen,
  Home,
  KeyRound,
  Send,
  Sparkles,
  Swords,
  Target,
} from "lucide-react";
import { FormEvent, useMemo, useState } from "react";

type Curriculum = Record<string, Record<string, string[]>>;

const curriculum: Curriculum = {
  "Secondary 1": {
    Mathematics: [
      "Whole Numbers",
      "Fractions and Decimals",
      "Ratio and Percentage",
      "Algebraic Expressions",
      "Geometry",
      "Statistics",
    ],
    Science: [
      "Scientific Investigation",
      "Cells",
      "Matter",
      "Forces",
      "Energy",
      "Ecosystems",
    ],
    English: [
      "Reading Comprehension",
      "Vocabulary",
      "Grammar",
      "Summary Writing",
      "Situational Writing",
      "Oral Communication",
    ],
    Geography: [
      "Map Reading",
      "Weather and Climate",
      "Natural Resources",
      "Human Settlements",
      "Sustainable Environment",
    ],
    History: [
      "Historical Sources",
      "Early Civilisations",
      "Trade and Exploration",
      "Singapore Before 1819",
      "Colonial Singapore",
    ],
  },

  "Secondary 2": {
    Mathematics: [
      "Linear Equations",
      "Expansion and Factorisation",
      "Graphs",
      "Pythagoras’ Theorem",
      "Mensuration",
      "Probability",
    ],
    Science: [
      "Transport in Living Things",
      "Human Reproduction",
      "Chemical Changes",
      "Electricity",
      "Light",
      "Heat Transfer",
    ],
    English: [
      "Critical Reading",
      "Inference Skills",
      "Editing",
      "Narrative Writing",
      "Expository Writing",
      "Oral Presentation",
    ],
    Geography: [
      "Housing",
      "Transport",
      "Tourism",
      "Water Resources",
      "Climate Change",
    ],
    History: [
      "Industrial Revolution",
      "Colonial Expansion",
      "World War I",
      "Japanese Occupation",
      "Post-war Singapore",
    ],
  },

  "Secondary 3": {
    "E-Mathematics": [
      "Quadratic Equations",
      "Coordinate Geometry",
      "Functions and Graphs",
      "Trigonometry",
      "Congruence and Similarity",
      "Data Analysis",
    ],
    Biology: [
      "Cell Structure",
      "Movement of Substances",
      "Nutrition",
      "Respiration",
      "Transport in Humans",
      "Coordination and Response",
    ],
    Chemistry: [
      "Experimental Chemistry",
      "Atomic Structure",
      "Chemical Bonding",
      "Acids, Bases and Salts",
      "The Periodic Table",
      "Metals",
    ],
    Physics: [
      "Physical Quantities",
      "Kinematics",
      "Dynamics",
      "Pressure",
      "Energy, Work and Power",
      "Thermal Physics",
    ],
    English: [
      "Argumentative Writing",
      "Discursive Writing",
      "Visual Text Comprehension",
      "Summary Skills",
      "Spoken Interaction",
    ],
  },

  "Secondary 4": {
    "E-Mathematics": [
      "Indices and Standard Form",
      "Matrices",
      "Vectors",
      "Probability",
      "Statistics",
      "Applications of Trigonometry",
    ],
    "A-Mathematics": [
      "Polynomials",
      "Logarithms",
      "Binomial Expansion",
      "Differentiation",
      "Integration",
      "Trigonometric Functions",
    ],
    Biology: [
      "Homeostasis",
      "Reproduction",
      "Inheritance",
      "Molecular Genetics",
      "Ecology",
      "Human Impact on Ecosystems",
    ],
    Chemistry: [
      "Mole Concept",
      "Electrolysis",
      "Energy Changes",
      "Rates of Reaction",
      "Organic Chemistry",
      "Chemical Analysis",
    ],
    Physics: [
      "Waves",
      "Electromagnetic Spectrum",
      "Electricity",
      "Magnetism",
      "Electromagnetic Induction",
      "Radioactivity",
    ],
  },

  "Secondary 5": {
    Mathematics: [
      "Algebra Revision",
      "Graphs and Functions",
      "Geometry and Trigonometry",
      "Statistics",
      "Probability",
      "Exam Applications",
    ],
    Science: [
      "Biology Revision",
      "Chemistry Revision",
      "Physics Revision",
      "Data Interpretation",
      "Scientific Reasoning",
      "Exam Applications",
    ],
    English: [
      "Paper 1 Writing",
      "Paper 2 Comprehension",
      "Summary Writing",
      "Editing",
      "Listening Comprehension",
      "Oral Examination",
    ],
  },
};

export default function ChallengesPage() {
  const grades = Object.keys(curriculum);

  const [roomCode, setRoomCode] = useState("");
  const [roomStatus, setRoomStatus] = useState("");

  const [selectedGrade, setSelectedGrade] = useState(grades[0]);

  const firstSubject = Object.keys(curriculum[grades[0]])[0];

  const [selectedSubject, setSelectedSubject] =
    useState(firstSubject);

  const [selectedTopic, setSelectedTopic] = useState(
    curriculum[grades[0]][firstSubject][0],
  );

  const [questionCount, setQuestionCount] = useState("5");
  const [difficulty, setDifficulty] = useState("Mixed");

  const [challengeGenerated, setChallengeGenerated] =
    useState(false);

  const subjects = useMemo(() => {
    return Object.keys(curriculum[selectedGrade]);
  }, [selectedGrade]);

  const topics = useMemo(() => {
    return curriculum[selectedGrade][selectedSubject] ?? [];
  }, [selectedGrade, selectedSubject]);

  function handleRoomSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    const cleanedCode = roomCode.trim().toUpperCase();

    if (!cleanedCode) {
      setRoomStatus(
        "Enter the room code shared by your teacher.",
      );
      return;
    }

    setRoomStatus(`Room ${cleanedCode} is ready to join.`);
  }

  function handleGradeChange(grade: string) {
    const newSubject = Object.keys(curriculum[grade])[0];
    const newTopic = curriculum[grade][newSubject][0];

    setSelectedGrade(grade);
    setSelectedSubject(newSubject);
    setSelectedTopic(newTopic);
    setChallengeGenerated(false);
  }

  function handleSubjectChange(subject: string) {
    setSelectedSubject(subject);
    setSelectedTopic(curriculum[selectedGrade][subject][0]);
    setChallengeGenerated(false);
  }

  function generateChallenge() {
    setChallengeGenerated(true);
  }

  return (
    <main className="min-h-screen bg-[#FFF9F3] text-[#542B16]">
      <div className="relative min-h-screen overflow-hidden pb-28">
        {/* Background decoration */}
        <div className="pointer-events-none absolute -left-44 -top-44 h-[500px] w-[500px] rounded-full bg-[#F6E8D9]/65 blur-3xl" />

        <div className="pointer-events-none absolute -right-44 top-32 h-[500px] w-[500px] rounded-full bg-[#FFE2D8]/50 blur-3xl" />

        <div className="pointer-events-none absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full bg-[#FFF0D4]/55 blur-3xl" />

        <div className="relative z-10">
          {/* Header */}
          <header className="mx-auto flex w-full max-w-5xl items-start justify-between px-5 pt-6 sm:px-8">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#C8663F]">
                Think and practise
              </p>

              <h1 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Challenges
              </h1>

              <p className="mt-2 max-w-xl text-sm font-medium leading-6 text-[#85736A] sm:text-base">
                Join your teacher’s classroom challenge or
                generate your own curriculum-based questions.
              </p>
            </div>

            <Link
              href="/profile"
              aria-label="Open profile"
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#F7DDCA] text-3xl shadow-[0_8px_24px_rgba(82,43,22,0.1)] transition hover:scale-105"
            >
              👨🏻
            </Link>
          </header>

          <div className="mx-auto w-full max-w-5xl px-5 pb-8 pt-8 sm:px-8">
            {/* Teacher room */}
            <section className="rounded-[28px] border border-[#EEDDD0] bg-white/90 p-5 shadow-[0_12px_32px_rgba(82,43,22,0.07)] sm:p-7">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFE6DA]">
                  <DoorOpen
                    size={25}
                    className="text-[#C8663F]"
                  />
                </div>

                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-[#C8663F]">
                    Teacher-created room
                  </p>

                  <h2 className="mt-1 text-xl font-extrabold sm:text-2xl">
                    Join your class challenge
                  </h2>

                  <p className="mt-2 text-sm font-medium leading-6 text-[#85736A]">
                    Enter the room code given by your teacher.
                  </p>
                </div>
              </div>

              <form
                onSubmit={handleRoomSubmit}
                className="mt-6 flex flex-col gap-3 sm:flex-row"
              >
                <div className="relative min-w-0 flex-1">
                  <KeyRound
                    size={20}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B18A75]"
                  />

                  <input
                    value={roomCode}
                    onChange={(event) => {
                      setRoomCode(event.target.value);
                      setRoomStatus("");
                    }}
                    maxLength={10}
                    placeholder="Enter room code"
                    className="w-full rounded-2xl border border-[#EAD9CB] bg-[#FFF9F4] py-3.5 pl-12 pr-4 text-sm font-bold uppercase tracking-wider text-[#60351F] outline-none transition placeholder:normal-case placeholder:font-medium placeholder:tracking-normal placeholder:text-[#A18C82] focus:border-[#C8663F]"
                  />
                </div>

                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 rounded-2xl bg-[#864315] px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_8px_18px_rgba(120,58,19,0.22)] transition hover:bg-[#72370F] active:scale-[0.98]"
                >
                  Join room
                  <Send size={17} />
                </button>
              </form>

              {roomStatus && (
                <div className="mt-4 rounded-2xl border border-[#F0CDB8] bg-[#FFF0E7] px-4 py-3 text-sm font-bold text-[#9A4E28]">
                  {roomStatus}
                </div>
              )}
            </section>

            {/* Divider */}
            <div className="my-8 flex items-center gap-4">
              <div className="h-px flex-1 bg-[#EADDD3]" />

              <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#A08B80]">
                Or create your own
              </span>

              <div className="h-px flex-1 bg-[#EADDD3]" />
            </div>

            {/* Challenge generator */}
            <section className="rounded-[28px] border border-[#EEDDD0] bg-white/90 p-5 shadow-[0_12px_32px_rgba(82,43,22,0.07)] sm:p-7">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFE6DA]">
                  <Sparkles
                    size={25}
                    className="text-[#C8663F]"
                  />
                </div>

                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-[#C8663F]">
                    Personal challenge
                  </p>

                  <h2 className="mt-1 text-xl font-extrabold sm:text-2xl">
                    Generate curriculum questions
                  </h2>

                  <p className="mt-2 text-sm font-medium leading-6 text-[#85736A]">
                    Choose your grade, subject and topic.
                  </p>
                </div>
              </div>

              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <SelectField
                  number="1"
                  label="Grade"
                  value={selectedGrade}
                  options={grades}
                  onChange={handleGradeChange}
                />

                <SelectField
                  number="2"
                  label="Subject"
                  value={selectedSubject}
                  options={subjects}
                  onChange={handleSubjectChange}
                />
              </div>

              {/* Topics */}
              <div className="mt-6">
                <div className="mb-3 flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FFE5D8] text-xs font-extrabold text-[#A6532C]">
                    3
                  </span>

                  <h3 className="text-sm font-extrabold">
                    Choose a topic
                  </h3>
                </div>

                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {topics.map((topic) => {
                    const isSelected = topic === selectedTopic;

                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => {
                          setSelectedTopic(topic);
                          setChallengeGenerated(false);
                        }}
                        className={`rounded-2xl border px-4 py-3 text-left text-sm font-bold transition ${
                          isSelected
                            ? "border-[#C8663F] bg-[#FFF0E7] text-[#91471F]"
                            : "border-[#EADCD1] bg-[#FFFDFB] text-[#75635B] hover:bg-[#FFF7F1]"
                        }`}
                      >
                        {isSelected && (
                          <span className="mr-1">✓</span>
                        )}

                        {topic}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <SelectField
                  number="4"
                  label="Number of questions"
                  value={questionCount}
                  options={["5", "10", "15"]}
                  onChange={(value) => {
                    setQuestionCount(value);
                    setChallengeGenerated(false);
                  }}
                />

                <SelectField
                  number="5"
                  label="Difficulty"
                  value={difficulty}
                  options={["Easy", "Mixed", "Hard"]}
                  onChange={(value) => {
                    setDifficulty(value);
                    setChallengeGenerated(false);
                  }}
                />
              </div>

              {/* Challenge summary */}
              <div className="mt-7 rounded-[24px] border border-[#F0DACA] bg-[#FFF8F2] p-5">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm">
                    <Brain
                      size={23}
                      className="text-[#D76F50]"
                    />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#C8663F]">
                      Your selection
                    </p>

                    <h3 className="mt-1 text-lg font-extrabold">
                      {selectedTopic}
                    </h3>

                    <p className="mt-1 text-sm font-semibold text-[#826F66]">
                      {selectedGrade} · {selectedSubject}
                    </p>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <SummaryItem
                    label="Questions"
                    value={questionCount}
                  />

                  <SummaryItem
                    label="Difficulty"
                    value={difficulty}
                  />

                  <SummaryItem
                    label="Reward"
                    value="+5 XP each"
                  />

                  <SummaryItem
                    label="Method"
                    value="Think first"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={generateChallenge}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#864315] px-5 py-4 text-sm font-extrabold text-white shadow-[0_9px_20px_rgba(120,58,19,0.24)] transition hover:bg-[#72370F] active:scale-[0.99]"
              >
                <Sparkles size={18} />
                Generate challenge
              </button>

              {challengeGenerated && (
                <div className="mt-5 rounded-[24px] border border-[#D9E4D4] bg-[#F2F8EF] p-5">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-xl shadow-sm">
                      ✓
                    </div>

                    <div>
                      <h3 className="font-extrabold text-[#4F7049]">
                        Challenge ready
                      </h3>

                      <p className="mt-1 text-sm font-medium leading-6 text-[#6C8068]">
                        Your {questionCount}-question{" "}
                        {selectedTopic} challenge has been
                        generated.
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="mt-4 w-full rounded-2xl bg-[#C8663F] px-4 py-3.5 text-sm font-extrabold text-white transition hover:bg-[#B45635]"
                  >
                    Start challenge
                  </button>
                </div>
              )}
            </section>
          </div>
        </div>

        {/* Same bottom navigation as the other pages */}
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
              active
            />

            <NavItem
              href="/profile"
              icon={<CircleUserRound size={25} />}
              label="Profile"
            />
          </div>
        </nav>
      </div>
    </main>
  );
}

function SelectField({
  number,
  label,
  value,
  options,
  onChange,
}: {
  number: string;
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center gap-2">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FFE5D8] text-xs font-extrabold text-[#A6532C]">
          {number}
        </span>

        <label className="text-sm font-extrabold">
          {label}
        </label>
      </div>

      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-2xl border border-[#EAD9CB] bg-[#FFF9F4] px-4 py-3.5 text-sm font-bold text-[#60351F] outline-none transition focus:border-[#C8663F]"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

function SummaryItem({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl bg-white p-3 shadow-sm">
      <p className="text-[10px] font-bold uppercase tracking-wide text-[#A28779]">
        {label}
      </p>

      <p className="mt-1 text-sm font-extrabold text-[#60351F]">
        {value}
      </p>
    </div>
  );
}

function NavItem({
  href,
  icon,
  label,
  active = false,
}: {
  href: string;
  icon: React.ReactNode;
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