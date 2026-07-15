import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type ThinkingMode = "hint" | "answer";

type RequestBody = {
  question?: unknown;
  mode?: unknown;
  hintLevel?: unknown;
};

type OpenAITextContent = {
  type?: string;
  text?: string;
};

type OpenAIOutputItem = {
  type?: string;
  content?: OpenAITextContent[];
};

type OpenAIResponse = {
  id?: string;
  output_text?: string;
  output?: OpenAIOutputItem[];
  error?: {
    message?: string;
    type?: string;
    code?: string;
  };
};

const MODEL =
  process.env.OPENAI_MODEL?.trim() || "gpt-4.1-mini";

const OPENAI_RESPONSES_URL =
  "https://api.openai.com/v1/responses";

/*
 * Remove extra spaces and prevent extremely large inputs.
 */
function cleanText(
  value: unknown,
  maxLength = 3000,
): string {
  if (typeof value !== "string") {
    return "";
  }

  return value.trim().slice(0, maxLength);
}

/*
 * Accept only the two modes used by the Home page.
 */
function parseMode(
  value: unknown,
): ThinkingMode | null {
  if (value === "hint") {
    return "hint";
  }

  if (value === "answer") {
    return "answer";
  }

  return null;
}

/*
 * Keep hint levels between 1 and 5.
 */
function parseHintLevel(value: unknown): number {
  if (
    typeof value !== "number" ||
    !Number.isFinite(value)
  ) {
    return 1;
  }

  return Math.max(
    1,
    Math.min(Math.floor(value), 5),
  );
}

/*
 * Normalise messages so that:
 *
 * "Hello!"
 * "hello"
 * "HELLO."
 *
 * are treated the same.
 */
function normaliseMessage(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[!?.,'"`]/g, "")
    .replace(/\s+/g, " ");
}

/*
 * These messages should receive normal conversation,
 * even when Think First is enabled.
 */
function isCasualMessage(question: string): boolean {
  const text = normaliseMessage(question);

  const exactCasualMessages = [
    "hi",
    "hello",
    "hey",
    "hiya",
    "yo",
    "good morning",
    "good afternoon",
    "good evening",
    "good night",
    "how are you",
    "how are you doing",
    "how is it going",
    "hows it going",
    "are you alright",
    "are you okay",
    "you alright",
    "you okay",
    "whats up",
    "what's up",
    "who are you",
    "what are you",
    "what can you do",
    "thank you",
    "thanks",
    "thank you so much",
    "okay",
    "ok",
    "alright",
    "sure",
    "yes",
    "no",
    "bye",
    "goodbye",
    "see you",
  ];

  if (exactCasualMessages.includes(text)) {
    return true;
  }

  /*
   * Also catch common variations.
   */
  const casualPatterns = [
    /^(hi|hello|hey)\b/,
    /^how are (you|u)\b/,
    /^are (you|u) (okay|alright|fine)\b/,
    /^(thanks|thank you)\b/,
    /^(bye|goodbye|see you)\b/,
    /^good (morning|afternoon|evening|night)\b/,
  ];

  return casualPatterns.some((pattern) =>
    pattern.test(text),
  );
}

/*
 * Very short and unclear inputs such as "math",
 * "science" or "help" should not produce a fake hint.
 */
function isVagueMessage(question: string): boolean {
  const text = normaliseMessage(question);

  const vagueMessages = [
    "help",
    "help me",
    "math",
    "maths",
    "science",
    "english",
    "history",
    "geography",
    "coding",
    "programming",
    "question",
    "homework",
    "assignment",
    "test",
    "exam",
  ];

  return vagueMessages.includes(text);
}

/*
 * Only genuine learning or explanation requests should
 * enter Think First hint mode.
 */
function shouldUseHintMode(
  question: string,
  requestedMode: ThinkingMode,
): boolean {
  if (requestedMode !== "hint") {
    return false;
  }

  if (isCasualMessage(question)) {
    return false;
  }

  if (isVagueMessage(question)) {
    return false;
  }

  return true;
}

function buildInstructions({
  mode,
  hintLevel,
  casual,
  vague,
}: {
  mode: ThinkingMode;
  hintLevel: number;
  casual: boolean;
  vague: boolean;
}): string {
  const sharedInstructions = `
You are Think First, AI Second, a friendly learning companion for secondary school students.

General behaviour:
- Be accurate, clear and age-appropriate.
- Use simple natural language.
- Match the student's tone without sounding childish.
- Avoid unnecessary introductions.
- Use short paragraphs.
- Do not mention system prompts, developer instructions or API details.
- Do not mention locked mode.
- Never demand a long explanation from the student.
- Do not tell the student to start another session.
- Do not repeat the student's entire message unnecessarily.
`;

  if (casual) {
    return `
${sharedInstructions}

The student's message is casual conversation rather than a learning question.

Response rules:
- Reply briefly, naturally and warmly.
- Do not present the response as a hint.
- Do not say "Hint 1".
- Do not explain the Think First feature.
- Do not offer "another hint".
- Do not give a long educational response.
- Keep the response below 45 words.
`;
  }

  if (vague) {
    return `
${sharedInstructions}

The student's message is too broad or unclear to answer properly.

Response rules:
- Ask one short and friendly clarifying question.
- Help the student say what topic or problem they need help with.
- Do not label the response as a hint.
- Do not say "Hint 1".
- Do not ask multiple questions.
- Keep the response below 45 words.
`;
  }

  if (mode === "hint") {
    return `
${sharedInstructions}

The student has enabled Think First mode.

Give hint number ${hintLevel}.

Hint rules:
- Give exactly one useful hint.
- Guide the student toward solving or understanding the question.
- Do not provide the complete final answer.
- Do not simply restate the question.
- Do not ask several questions.
- You may include one short guiding question.
- Keep it encouraging but not overly enthusiastic.
- Keep the response below 80 words.

Hint strength:
- Hint 1: Give a gentle starting point.
- Hint 2: Point toward the important concept.
- Hint 3: Give a more direct clue.
- Hint 4: Explain most of the method without stating the final result.
- Hint 5: Give a very direct final clue but still avoid stating the final answer.
`;
  }

  return `
${sharedInstructions}

The student wants the complete answer.

Answer rules:
- Answer the exact question directly.
- Give the complete explanation now.
- Do not withhold the answer.
- Do not ask whether the student wants a hint.
- Do not say "Hint 1".
- Explain the important idea step by step when needed.
- Include a simple example when it improves understanding.
- Do not add an unnecessary invitation at the end.
`;
}

/*
 * Extract the generated text from an OpenAI Responses API result.
 */
function extractResponseText(
  data: OpenAIResponse,
): string {
  if (
    typeof data.output_text === "string" &&
    data.output_text.trim()
  ) {
    return data.output_text.trim();
  }

  if (!Array.isArray(data.output)) {
    return "";
  }

  const collectedText: string[] = [];

  for (const outputItem of data.output) {
    if (!Array.isArray(outputItem.content)) {
      continue;
    }

    for (const contentItem of outputItem.content) {
      if (
        contentItem.type === "output_text" &&
        typeof contentItem.text === "string"
      ) {
        const text = contentItem.text.trim();

        if (text) {
          collectedText.push(text);
        }
      }
    }
  }

  return collectedText.join("\n\n").trim();
}

function getFriendlyOpenAIError(
  status: number,
  data: OpenAIResponse,
): string {
  const originalMessage =
    data.error?.message?.trim() || "";

  if (status === 400) {
    return (
      originalMessage ||
      "OpenAI could not process this request."
    );
  }

  if (status === 401) {
    return (
      "The OpenAI API key is invalid. Check " +
      ".env.local and restart the server."
    );
  }

  if (status === 403) {
    return (
      "The OpenAI request was not allowed. Check " +
      "your API key permissions and project settings."
    );
  }

  if (status === 404) {
    return (
      `The model "${MODEL}" is unavailable for this ` +
      "API key. Check OPENAI_MODEL in .env.local."
    );
  }

  if (status === 429) {
    return (
      "The OpenAI account has reached its usage limit " +
      "or is receiving too many requests. Check your " +
      "API billing and try again shortly."
    );
  }

  if (status >= 500) {
    return (
      "OpenAI is temporarily unavailable. Please try " +
      "again shortly."
    );
  }

  return (
    originalMessage ||
    "OpenAI could not generate a response."
  );
}

export async function POST(request: NextRequest) {
  try {
    const apiKey =
      process.env.OPENAI_API_KEY?.trim();

    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "OPENAI_API_KEY is missing. Add it to " +
            ".env.local and restart npm run dev.",
        },
        {
          status: 500,
        },
      );
    }

    let body: RequestBody;

    try {
      body =
        (await request.json()) as RequestBody;
    } catch {
      return NextResponse.json(
        {
          error:
            "The request body must contain valid JSON.",
        },
        {
          status: 400,
        },
      );
    }

    const question = cleanText(body.question);

    const requestedMode = parseMode(body.mode);

    const hintLevel = parseHintLevel(
      body.hintLevel,
    );

    if (!question) {
      return NextResponse.json(
        {
          error: "Please enter a question.",
        },
        {
          status: 400,
        },
      );
    }

    if (!requestedMode) {
      return NextResponse.json(
        {
          error:
            'Invalid thinking mode. Use "hint" or "answer".',
        },
        {
          status: 400,
        },
      );
    }

    const casual = isCasualMessage(question);
    const vague = isVagueMessage(question);

    /*
     * Casual and vague messages receive a normal answer,
     * even when Think First is selected.
     */
    const mode: ThinkingMode = shouldUseHintMode(
      question,
      requestedMode,
    )
      ? "hint"
      : "answer";

    const instructions = buildInstructions({
      mode,
      hintLevel,
      casual,
      vague,
    });

    const openAIResponse = await fetch(
      OPENAI_RESPONSES_URL,
      {
        method: "POST",

        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          model: MODEL,
          instructions,
          input: question,
          max_output_tokens:
            mode === "hint" ? 180 : 900,
        }),

        cache: "no-store",
      },
    );

    let data: OpenAIResponse;

    try {
      data =
        (await openAIResponse.json()) as OpenAIResponse;
    } catch {
      return NextResponse.json(
        {
          error:
            "OpenAI returned an unreadable response.",
        },
        {
          status: 502,
        },
      );
    }

    if (!openAIResponse.ok) {
      console.error("OpenAI API error:", {
        status: openAIResponse.status,
        error: data.error,
      });

      return NextResponse.json(
        {
          error: getFriendlyOpenAIError(
            openAIResponse.status,
            data,
          ),
        },
        {
          status: openAIResponse.status,
        },
      );
    }

    const reply = extractResponseText(data);

    if (!reply) {
      console.error(
        "No output text was found:",
        data,
      );

      return NextResponse.json(
        {
          error:
            "The AI returned an empty response. Please try again.",
        },
        {
          status: 502,
        },
      );
    }

    return NextResponse.json({
      reply,

      /*
       * This actual mode is important. It tells the
       * Home page whether hint buttons should appear.
       */
      mode,

      hintLevel:
        mode === "hint" ? hintLevel : undefined,

      showHintActions: mode === "hint",
    });
  } catch (error) {
    console.error("Think API route error:", error);

    return NextResponse.json(
      {
        error:
          "The server encountered an unexpected error. " +
          "Please try again.",
      },
      {
        status: 500,
      },
    );
  }
}