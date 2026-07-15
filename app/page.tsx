"use client";

import Link from "next/link";
import {
  Brain,
  Check,
  CircleUserRound,
  Home,
  Lightbulb,
  RefreshCw,
  Send,
  Swords,
  Target,
  UserRound,
} from "lucide-react";
import {
  FormEvent,
  KeyboardEvent,
  ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

type MessageRole = "user" | "assistant";
type MessageMode = "hint" | "answer" | "error";

type ChatMessage = {
  id: string;
  role: MessageRole;
  text: string;
  mode?: MessageMode;
  question?: string;
  hintLevel?: number;
  showActions?: boolean;
};

type ApiResponse = {
  reply?: string;
  answer?: string;
  message?: string;
  error?: string;
  mode?: "hint" | "answer";
  hintLevel?: number;
  showHintActions?: boolean;
};

type ApiResult = {
  reply: string;
  mode: "hint" | "answer";
  hintLevel?: number;
  showHintActions: boolean;
};

function createId() {
  return `${Date.now()}-${Math.random()
    .toString(36)
    .slice(2)}`;
}

export default function HomePage() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>(
    [],
  );
  const [thinkFirst, setThinkFirst] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const messageAreaRef = useRef<HTMLDivElement | null>(
    null,
  );

  const inputRef = useRef<HTMLTextAreaElement | null>(
    null,
  );

  useEffect(() => {
    const savedPreference = localStorage.getItem(
      "thinkFirstEnabled",
    );

    if (savedPreference !== null) {
      setThinkFirst(savedPreference === "true");
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "thinkFirstEnabled",
      String(thinkFirst),
    );
  }, [thinkFirst]);

  useEffect(() => {
    const container = messageAreaRef.current;

    if (!container) {
      return;
    }

    container.scrollTo({
      top: container.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isLoading]);

  async function callThinkApi({
    currentQuestion,
    requestedMode,
    hintLevel = 1,
  }: {
    currentQuestion: string;
    requestedMode: "hint" | "answer";
    hintLevel?: number;
  }): Promise<ApiResult> {
    const response = await fetch("/api/think", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        question: currentQuestion,
        mode: requestedMode,
        hintLevel,
      }),
    });

    let data: ApiResponse;

    try {
      data = (await response.json()) as ApiResponse;
    } catch {
      throw new Error(
        "The server returned an unreadable response.",
      );
    }

    if (!response.ok) {
      throw new Error(
        data.error ||
          data.message ||
          "The AI could not respond. Please try again.",
      );
    }

    const reply =
      data.reply || data.answer || data.message;

    if (!reply || typeof reply !== "string") {
      throw new Error(
        "The AI returned an empty response.",
      );
    }

    /*
     * Use the actual mode returned by the API.
     *
     * Example:
     * The page requests "hint" for the message "hi".
     * The API recognises it as casual conversation and
     * returns mode: "answer".
     */
    const actualMode: "hint" | "answer" =
      data.mode === "hint" ? "hint" : "answer";

    return {
      reply,
      mode: actualMode,

      hintLevel:
        actualMode === "hint"
          ? data.hintLevel ?? hintLevel
          : undefined,

      showHintActions:
        actualMode === "hint" &&
        (data.showHintActions ?? true),
    };
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    const cleanQuestion = question.trim();

    if (!cleanQuestion || isLoading) {
      return;
    }

    const requestedMode: "hint" | "answer" =
      thinkFirst ? "hint" : "answer";

    const userMessage: ChatMessage = {
      id: createId(),
      role: "user",
      text: cleanQuestion,
      question: cleanQuestion,
    };

    setMessages((currentMessages) => [
      ...currentMessages,
      userMessage,
    ]);

    setQuestion("");
    setIsLoading(true);

    try {
      const result = await callThinkApi({
        currentQuestion: cleanQuestion,
        requestedMode,
        hintLevel: 1,
      });

      const assistantMessage: ChatMessage = {
        id: createId(),
        role: "assistant",
        text: result.reply,

        /*
         * Important:
         * Use the API result, not requestedMode.
         */
        mode: result.mode,

        question: cleanQuestion,

        hintLevel:
          result.mode === "hint"
            ? result.hintLevel
            : undefined,

        showActions:
          result.mode === "hint" &&
          result.showHintActions,
      };

      setMessages((currentMessages) => [
        ...currentMessages,
        assistantMessage,
      ]);
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.";

      setMessages((currentMessages) => [
        ...currentMessages,
        {
          id: createId(),
          role: "assistant",
          text: errorMessage,
          mode: "error",
          showActions: false,
        },
      ]);
    } finally {
      setIsLoading(false);

      setTimeout(() => {
        inputRef.current?.focus();
      }, 0);
    }
  }

  async function handleAnotherHint(
    message: ChatMessage,
  ) {
    if (!message.question || isLoading) {
      return;
    }

    const nextHintLevel =
      (message.hintLevel ?? 1) + 1;

    setMessages((currentMessages) =>
      currentMessages.map((currentMessage) =>
        currentMessage.id === message.id
          ? {
              ...currentMessage,
              showActions: false,
            }
          : currentMessage,
      ),
    );

    setIsLoading(true);

    try {
      const result = await callThinkApi({
        currentQuestion: message.question,
        requestedMode: "hint",
        hintLevel: nextHintLevel,
      });

      setMessages((currentMessages) => [
        ...currentMessages,
        {
          id: createId(),
          role: "assistant",
          text: result.reply,
          mode: result.mode,
          question: message.question,

          hintLevel:
            result.mode === "hint"
              ? result.hintLevel
              : undefined,

          showActions:
            result.mode === "hint" &&
            result.showHintActions,
        },
      ]);
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "The next hint could not be generated.";

      setMessages((currentMessages) => [
        ...currentMessages,
        {
          id: createId(),
          role: "assistant",
          text: errorMessage,
          mode: "error",
          showActions: false,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleShowAnswer(
    message: ChatMessage,
  ) {
    if (!message.question || isLoading) {
      return;
    }

    setMessages((currentMessages) =>
      currentMessages.map((currentMessage) =>
        currentMessage.id === message.id
          ? {
              ...currentMessage,
              showActions: false,
            }
          : currentMessage,
      ),
    );

    setIsLoading(true);

    try {
      const result = await callThinkApi({
        currentQuestion: message.question,
        requestedMode: "answer",
      });

      setMessages((currentMessages) => [
        ...currentMessages,
        {
          id: createId(),
          role: "assistant",
          text: result.reply,
          mode: result.mode,
          question: message.question,
          showActions: false,
        },
      ]);
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "The answer could not be generated.";

      setMessages((currentMessages) => [
        ...currentMessages,
        {
          id: createId(),
          role: "assistant",
          text: errorMessage,
          mode: "error",
          showActions: false,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  function handleNewSession() {
    setMessages([]);
    setQuestion("");

    setTimeout(() => {
      inputRef.current?.focus();
    }, 0);
  }

  function handleKeyDown(
    event: KeyboardEvent<HTMLTextAreaElement>,
  ) {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !isLoading
    ) {
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    }
  }

  return (
    <main className="min-h-screen bg-[#FFF9F3] text-[#542B16]">
      <div className="relative min-h-screen overflow-hidden pb-28">
        {/* Background decorations copied from Profile */}
        <div className="pointer-events-none absolute -left-44 -top-44 h-[500px] w-[500px] rounded-full bg-[#F6E8D9]/65 blur-3xl" />

        <div className="pointer-events-none absolute -right-44 top-24 h-[500px] w-[500px] rounded-full bg-[#FFE2D8]/50 blur-3xl" />

        <div className="pointer-events-none absolute bottom-0 left-1/3 h-[420px] w-[420px] rounded-full bg-[#FFF0D4]/55 blur-3xl" />

        <div className="relative z-10">
          {/* Header */}
          <header className="mx-auto flex w-full max-w-6xl items-start justify-between gap-4 px-5 pt-6 sm:px-8 lg:px-12">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#C8663F]">
                Thinking session
              </p>

              <h1 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Think, try, then learn
              </h1>

              <p className="mt-2 max-w-xl text-sm font-medium leading-6 text-[#85736A] sm:text-base">
                Ask a question and choose whether you
                want a helpful hint or the full answer
                immediately.
              </p>
            </div>

            <button
              type="button"
              onClick={handleNewSession}
              className="flex shrink-0 items-center gap-2 rounded-2xl border border-[#EEDDD0] bg-white/90 px-4 py-3 text-sm font-extrabold text-[#754126] shadow-[0_8px_24px_rgba(82,43,22,0.07)] transition hover:bg-[#FFF7F1]"
            >
              <RefreshCw size={18} />

              <span className="hidden sm:inline">
                New session
              </span>
            </button>
          </header>

          {/* Main content */}
          <div className="mx-auto w-full max-w-6xl px-5 pb-8 pt-8 sm:px-8 lg:px-12">
            <section className="flex min-h-[calc(100vh-230px)] flex-col overflow-hidden rounded-[30px] border border-[#EEDDD0] bg-white/90 shadow-[0_12px_32px_rgba(82,43,22,0.07)]">
              {/* Messages */}
              <div
                ref={messageAreaRef}
                className="min-h-[390px] flex-1 overflow-y-auto px-5 py-6 sm:px-7 sm:py-7"
              >
                {messages.length === 0 &&
                !isLoading ? (
                  <EmptyChat />
                ) : (
                  <div className="space-y-6">
                    {messages.map((message) => (
                      <div key={message.id}>
                        <div
                          className={`flex items-start gap-3 ${
                            message.role === "user"
                              ? "justify-end"
                              : "justify-start"
                          }`}
                        >
                          {message.role ===
                            "assistant" && (
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FFE6DA] text-[#C8663F]">
                              <Brain
                                size={23}
                                strokeWidth={2.2}
                              />
                            </div>
                          )}

                          <div
                            className={`max-w-[85%] whitespace-pre-wrap rounded-[24px] px-5 py-4 text-sm font-medium leading-7 sm:max-w-[76%] sm:text-base ${
                              message.role === "user"
                                ? "rounded-tr-md bg-[#F4E4D8] text-[#63351F]"
                                : message.mode ===
                                    "error"
                                  ? "rounded-tl-md border border-[#F0C6BD] bg-[#FFF3F0] text-[#A0392D]"
                                  : message.mode ===
                                      "hint"
                                    ? "rounded-tl-md border border-[#EADCC5] bg-[#FFFBF2] text-[#544237]"
                                    : "rounded-tl-md border border-[#D8E4D2] bg-[#F6FAF3] text-[#45382F]"
                            }`}
                          >
                            {message.mode ===
                              "hint" && (
                              <div className="mb-2 flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-[#A76637]">
                                <Lightbulb
                                  size={15}
                                />

                                Hint{" "}
                                {message.hintLevel ??
                                  1}
                              </div>
                            )}

                            {message.text}
                          </div>

                          {message.role === "user" && (
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F3E3D8] text-[#81482C]">
                              <UserRound
                                size={23}
                                strokeWidth={2.2}
                              />
                            </div>
                          )}
                        </div>

                        {message.role ===
                          "assistant" &&
                          message.mode === "hint" &&
                          message.showActions && (
                            <div className="ml-14 mt-3 flex flex-wrap gap-2">
                              <button
                                type="button"
                                disabled={isLoading}
                                onClick={() =>
                                  handleAnotherHint(
                                    message,
                                  )
                                }
                                className="flex items-center gap-1.5 rounded-xl border border-[#E3CDBF] bg-white px-3 py-2 text-xs font-extrabold text-[#754329] transition hover:bg-[#FFF8F3] disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
                              >
                                <Lightbulb
                                  size={15}
                                />

                                Another hint
                              </button>

                              <button
                                type="button"
                                disabled={isLoading}
                                onClick={() =>
                                  handleShowAnswer(
                                    message,
                                  )
                                }
                                className="rounded-xl bg-[#864315] px-3.5 py-2 text-xs font-extrabold text-white transition hover:bg-[#72370F] disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
                              >
                                Show answer
                              </button>
                            </div>
                          )}
                      </div>
                    ))}

                    {isLoading && <LoadingMessage />}
                  </div>
                )}
              </div>

              {/* Input */}
              <form
                onSubmit={handleSubmit}
                className="border-t border-[#EFE2D8] bg-[#FFFDFB]/90 px-5 py-5 sm:px-7"
              >
                <div className="mb-3 flex items-center justify-between gap-4">
                  <label
                    htmlFor="question"
                    className="text-sm font-extrabold text-[#884823] sm:text-base"
                  >
                    {messages.length > 0
                      ? "Ask a follow-up question"
                      : "Ask a question"}
                  </label>

                  <button
                    type="button"
                    aria-pressed={thinkFirst}
                    title={
                      thinkFirst
                        ? "Think First is on. Receive a hint before the full answer."
                        : "Think First is off. Receive the full answer immediately."
                    }
                    onClick={() =>
                      setThinkFirst(
                        (currentValue) =>
                          !currentValue,
                      )
                    }
                    className={`flex shrink-0 items-center gap-1.5 rounded-lg px-1.5 py-1 text-[11px] font-bold transition sm:text-xs ${
                      thinkFirst
                        ? "text-[#8F5639]"
                        : "text-[#A6968E]"
                    }`}
                  >
                    <span
                      className={`flex h-[17px] w-[17px] items-center justify-center rounded-[5px] border transition ${
                        thinkFirst
                          ? "border-[#A85A35] bg-[#A85A35] text-white"
                          : "border-[#CFC1B9] bg-white text-transparent"
                      }`}
                    >
                      <Check
                        size={11}
                        strokeWidth={3}
                      />
                    </span>

                    Think First
                  </button>
                </div>

                <div className="flex items-end gap-3 rounded-[24px] border border-[#E7CFC0] bg-white p-3 transition focus-within:border-[#C98868] focus-within:ring-4 focus-within:ring-[#F6E8DF]">
                  <textarea
                    ref={inputRef}
                    id="question"
                    value={question}
                    disabled={isLoading}
                    rows={2}
                    maxLength={2000}
                    placeholder={
                      messages.length > 0
                        ? "Ask a follow-up or enter a new question..."
                        : "Ask anything you want to understand..."
                    }
                    onChange={(event) =>
                      setQuestion(
                        event.target.value,
                      )
                    }
                    onKeyDown={handleKeyDown}
                    className="max-h-40 min-h-[64px] flex-1 resize-none bg-transparent px-2 py-3 text-sm font-medium leading-7 text-[#4F3325] outline-none placeholder:text-[#B6A097] disabled:cursor-not-allowed sm:text-base"
                  />

                  <button
                    type="submit"
                    disabled={
                      !question.trim() || isLoading
                    }
                    aria-label="Send question"
                    className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-2xl bg-[#C9A48D] text-white transition hover:bg-[#B7886D] active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Send
                      size={23}
                      strokeWidth={2.1}
                    />
                  </button>
                </div>
              </form>
            </section>
          </div>
        </div>

        {/* Exact navigation style from Profile */}
        <nav className="fixed bottom-0 left-0 right-0 z-40 h-[78px] border-t border-[#EFE2D8] bg-[#FFFDFB]/95 backdrop-blur-xl">
          <div className="mx-auto grid h-full w-full max-w-4xl grid-cols-4 px-2">
            <NavItem
              href="/"
              icon={<Home size={25} />}
              label="Home"
              active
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
              icon={
                <CircleUserRound size={25} />
              }
              label="Profile"
            />
          </div>
        </nav>
      </div>
    </main>
  );
}

function EmptyChat() {
  return (
    <div className="flex min-h-[390px] items-center justify-center">
      <div className="max-w-md px-4 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFE6DA] text-[#C8663F]">
          <Brain size={26} />
        </div>

        <h2 className="mt-4 text-xl font-extrabold">
          What are you curious about?
        </h2>

        <p className="mt-2 text-sm font-medium leading-6 text-[#85736A]">
          Ask any school, real-life or general
          question. Keep Think First selected when you
          want a hint before the full answer.
        </p>
      </div>
    </div>
  );
}

function LoadingMessage() {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FFE6DA] text-[#C8663F]">
        <Brain size={23} strokeWidth={2.2} />
      </div>

      <div className="rounded-[24px] rounded-tl-md border border-[#EADFD8] bg-[#FFFDFB] px-5 py-4">
        <div className="flex gap-1.5">
          <span className="h-2 w-2 animate-bounce rounded-full bg-[#B98B74] [animation-delay:-0.3s]" />

          <span className="h-2 w-2 animate-bounce rounded-full bg-[#B98B74] [animation-delay:-0.15s]" />

          <span className="h-2 w-2 animate-bounce rounded-full bg-[#B98B74]" />
        </div>
      </div>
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