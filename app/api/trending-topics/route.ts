import { NextResponse } from "next/server";

type NewsArticle = {
  title?: string | null;
  description?: string | null;
};

type TrendingTopic = {
  name: string;
  description: string;
};

const fallbackTopics: TrendingTopic[] = [
  {
    name: "Artificial Intelligence",
    description: "Explore how AI is changing education and daily life.",
  },
  {
    name: "Climate Technology",
    description: "Discuss technologies designed to protect the environment.",
  },
  {
    name: "Space Exploration",
    description: "Think about discoveries, missions and the future of space travel.",
  },
  {
    name: "Digital Safety",
    description: "Explore privacy, cybersecurity and responsible internet use.",
  },
  {
    name: "Sustainable Transport",
    description: "Discuss cleaner ways for people to travel.",
  },
  {
    name: "Robotics",
    description: "Explore how robots can support people and society.",
  },
];

const topicRules = [
  {
    name: "Artificial Intelligence",
    description: "Explore how AI is changing education and daily life.",
    keywords: ["artificial intelligence", " ai ", "chatbot", "machine learning"],
  },
  {
    name: "Robotics",
    description: "Explore how robots can support people and society.",
    keywords: ["robot", "robotics", "automation"],
  },
  {
    name: "Climate Technology",
    description: "Discuss technologies designed to protect the environment.",
    keywords: [
      "climate",
      "carbon",
      "renewable",
      "solar",
      "sustainability",
      "green energy",
    ],
  },
  {
    name: "Space Exploration",
    description: "Think about discoveries and the future of space travel.",
    keywords: [
      "space",
      "moon",
      "mars",
      "satellite",
      "astronomy",
      "nasa",
    ],
  },
  {
    name: "Digital Safety",
    description: "Explore privacy, cybersecurity and responsible internet use.",
    keywords: [
      "cybersecurity",
      "cyber security",
      "online safety",
      "data privacy",
      "digital privacy",
      "scam",
    ],
  },
  {
    name: "Technology and Education",
    description: "Discuss how technology affects teaching and learning.",
    keywords: [
      "education technology",
      "school technology",
      "digital learning",
      "online learning",
      "students",
    ],
  },
  {
    name: "Sustainable Transport",
    description: "Discuss cleaner and smarter ways for people to travel.",
    keywords: [
      "electric vehicle",
      "public transport",
      "sustainable transport",
      "self-driving",
      "transport technology",
    ],
  },
  {
    name: "Health Technology",
    description: "Explore how technology can support healthier communities.",
    keywords: [
      "health technology",
      "medical technology",
      "healthcare innovation",
      "wearable technology",
    ],
  },
];

const blockedKeywords = [
  "murder",
  "killed",
  "weapon",
  "shooting",
  "explicit",
  "gambling",
  "betting",
  "drug trafficking",
];

function isSuitable(text: string) {
  const lowerText = text.toLowerCase();

  return !blockedKeywords.some((keyword) =>
    lowerText.includes(keyword)
  );
}

function identifyTopics(articles: NewsArticle[]): TrendingTopic[] {
  const articleText = articles
    .filter((article) =>
      isSuitable(`${article.title ?? ""} ${article.description ?? ""}`)
    )
    .map(
      (article) =>
        `${article.title ?? ""} ${article.description ?? ""}`.toLowerCase()
    )
    .join(" ");

  const matchedTopics = topicRules.filter((topic) =>
    topic.keywords.some((keyword) => articleText.includes(keyword))
  );

  return matchedTopics.slice(0, 6);
}

export async function GET() {
  const apiKey = process.env.NEWS_API_KEY;

  if (!apiKey) {
    return NextResponse.json({
      topics: fallbackTopics,
      source: "fallback",
      updatedAt: new Date().toISOString(),
    });
  }

  try {
    const url = new URL("https://newsapi.org/v2/top-headlines");

    url.searchParams.set("country", "us");
    url.searchParams.set(
      "category",
      "technology"
    );
    url.searchParams.set("pageSize", "50");
    url.searchParams.set("apiKey", apiKey);

    const response = await fetch(url, {
      next: {
        revalidate: 21600,
      },
    });

    if (!response.ok) {
      throw new Error(`News service returned ${response.status}`);
    }

    const data = await response.json();
    

    const topics = identifyTopics(data.articles ?? []);

    return NextResponse.json({
      topics: topics.length >= 3 ? topics : fallbackTopics,
      source: topics.length >= 3 ? "live" : "fallback",
      updatedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Unable to load trending topics:", error);

    return NextResponse.json({
      topics: fallbackTopics,
      source: "fallback",
      updatedAt: new Date().toISOString(),
    });
  }
}