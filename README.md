# Think First, AI Second

## Install and run

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Main pages

- `/` Home thinking companion
- `/arena` Peer Arena
- `/challenges` Curriculum challenges
- `/profile` Profile, XP, confidence, badges and avatar shop

## Environment variables

Copy `.env.example` to `.env.local` and replace the placeholder values.

The Home page uses `/api/think` to request hints and final explanations from the OpenAI Responses API. If the API is unavailable, it falls back to the prepared prototype explanations. The trending-topic route uses `NEWS_API_KEY` and safely falls back to built-in topics when no key is present.
