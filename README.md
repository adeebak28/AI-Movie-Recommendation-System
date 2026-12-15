# AI Movie Recommendation System

A web app that recommends movies from your description, preferred genre and mood. A React frontend sends your preferences to an Express backend, which uses LangChain and Google Gemini to return structured results.

## Features

- Free-text request, such as "Suggest movies for a rainy night"
- Genre, mood and number of movies (1–5)
- Cards showing title, year, rating, genres, cast and why each movie matches
- AI output validated against a Zod schema
- Loading, empty and error states, with retry and a 60-second timeout
- Responsive layout for phones and desktops

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React 19, TypeScript, Vite 6, Lucide icons, CSS |
| Backend | Node.js, Express 4, TypeScript, tsx |
| AI | LangChain, Google Gemini (`gemini-3.5-flash-lite`) |
| Validation | Zod 4 (AI output) |

## Architecture

```mermaid
flowchart LR
    U[Browser] --> F[React + Vite<br/>port 3000]
    F -->|POST /api/recommend<br/>via Vite proxy| R[Express route<br/>port 9000]
    R --> C[Controller]
    C --> S[LangChain service]
    S --> G[Google Gemini]
    G --> Z[Zod schema check]
    Z -->|JSON| U
```

## Project structure

```text
AI-Movie-Recommendation-System/
├── backend/
│   ├── src/
│   │   ├── controllers/recommended.controller.ts
│   │   ├── routes/recommended.routes.ts
│   │   ├── schemas/movie.schema.ts
│   │   ├── services/langchain.service.ts
│   │   └── index.ts
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── api/recommend.ts
│   │   ├── components/        # PreferenceForm, Results, MovieCard, ErrorBoundary
│   │   ├── hooks/useRecommendations.ts
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   ├── index.css
│   │   ├── types.ts
│   │   └── vite-env.d.ts
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
└── README.md
```

## Requirements

- Node.js 20 or newer, with npm
- A Google Gemini API key from [Google AI Studio](https://aistudio.google.com/)
- An internet connection
- A modern browser

## Setup

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/AI-Movie-Recommendation-System.git
cd AI-Movie-Recommendation-System
```

### 2. Start the backend

Create `backend/.env`:

```dotenv
GOOGLE_API_KEY=your_api_key_here
PORT=9000
```

```bash
cd backend
npm install
npm run dev
```

### 3. Start the frontend

In a second terminal, create `frontend/.env`:

```dotenv
BACKEND_URL=http://localhost:9000
# Leave empty for local development
VITE_API_URL=
```

```bash
cd frontend
npm install
npm run dev
```

## Usage

1. Open `http://localhost:3000`.
2. Describe what you want to watch.
3. Choose a genre, mood and number of movies.
4. Select **Get recommendations**.

To use it on a phone, connect to the same Wi-Fi and open the "Network" address printed by Vite.

## API

### `GET /health`

Returns `{ "status": "ok" }`.

### `POST /api/recommend`

Request:

```json
{
  "userPrompt": "Suggest movies for a rainy night",
  "genre": "Thriller",
  "mood": "Relaxed",
  "count": 3
}
```

Response:

```json
{
  "movies": [
    {
      "title": "Example Movie",
      "genre": ["Thriller"],
      "year": 2020,
      "cast": ["Actor One", "Actor Two", "Actor Three"],
      "reason": "Why it suits your mood",
      "rating": 7.8
    }
  ]
}
```

Server failures return status `500` with `{ "error": "Something went wrong!" }`.

## Security considerations

Already in place:

- The API key stays on the backend.
- The browser receives a generic error message, not internal details.

Before deploying publicly:

- Keep `.env` files in `.gitignore` for both folders. If a key is ever committed, revoke it and create a new one.
- Validate request bodies, and limit prompt length and movie count on the server.
- Add rate limiting to protect your API quota.
- Restrict CORS to your frontend's domain.
- Treat user prompts as untrusted, since they can try to override the AI's instructions.
- Add security headers (for example, with Helmet) and use HTTPS.
- The Vite development server is visible to your local network. Don't use it for production, and only run it on networks you trust.

## Known limitations

- AI-generated cast, years and ratings can be wrong. Ratings are not official IMDb scores.
- No database, user accounts or saved history.
- No automated tests yet.

## Troubleshooting

| Problem | What to check |
|---|---|
| Recommendations fail | The backend terminal, your API key and your quota |
| Backend not responding | It is running, and `BACKEND_URL` matches its port |
| Port 3000 already in use | Stop the other process using it |
| Phone can't open the site | Same Wi-Fi, and your firewall allows Node.js |

## Future improvements

- Verify movie details and add posters using TMDB
- Request validation, rate limiting and tests
- Watchlist, history and user accounts
- Filters for language, release year and streaming service
- Streaming responses and caching
- Production build scripts and deployment

## License

ISC
