# FlixExplorer

> A modern movie and TV show discovery app built with **Angular 20**, **Angular Material**, and the **TMDB API**.

FlixExplorer lets you browse trending movies and TV shows, search for titles, view details (cast, synopsis, ratings), and discover where to watch them across streaming platforms (Netflix, Prime Video, Disney+, and more) — all with a clean, responsive design.

---

## Features

- **Trending** — Browse weekly trending movies and TV shows
- **Search** — Search across movies and TV shows by title
- **Details** — View synopsis, ratings, release dates, and genres
- **Watch Providers** — See which streaming platforms offer a title
- **Platform Discovery** — Browse movies and TV available on specific providers
- **Now Playing** — Find movies currently in theatres near Switzerland
- **Responsive** — Optimized for desktop and mobile (Angular Material)

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Angular 20 (Standalone Components, Signals) |
| **UI** | Angular Material 20, Angular CDK |
| **Language** | TypeScript 5.9 |
| **API** | TMDB (The Movie Database) v3 |
| **Build** | Angular CLI — `@angular/build:application` |
| **Testing** | Jasmine, Karma |

---

## Project Structure

```
src/
├── app/
│   ├── core/                       # Singleton services and models
│   │   ├── models/                 # TypeScript interfaces (TMDB types)
│   │   └── services/               # TMDB API service
│   ├── features/                   # Business feature modules
│   │   ├── details/
│   │   │   ├── movie/              # Movie detail page
│   │   │   └── tv/                 # TV show detail page
│   │   ├── home/                   # Home page (trending carousels)
│   │   ├── platforms/
│   │   │   ├── movie/              # Movies by streaming provider
│   │   │   ├── theatre/            # Now playing in theatres
│   │   │   └── tv/                 # TV shows by streaming provider
│   │   └── search/                 # Search results page
│   ├── layout/
│   │   └── navbar/                 # Top navigation bar
│   └── shared/                     # Reusable components, directives, pipes
│       ├── components/             # Shared UI components
│       │   ├── media-card/         # Reusable media card component
│       │   ├── media-carousel/     # Horizontal carousel component
│       │   └── paginated-list/     # Paginated list component
│       ├── directives/             # Custom directives
│       └── pipes/                  # Custom Angular pipes
└── environments/                   # API key configuration
```

---

## Getting Started

### Prerequisites

- **Node.js 20+**
- **Angular CLI 20** (`npm install -g @angular/cli`)
- A **TMDB API key** (free)

### 1. Get a TMDB API Key

1. Create an account at [themoviedb.org](https://www.themoviedb.org)
2. Go to **Settings** → **API** → **Generate a new key**
3. Copy the **API Read Access Token** (JWT format)

### 2. Configure Environment

```bash
# Copy the example environment file
cp src/environments/environment.example.ts src/environments/environment.ts

# Edit the file and paste your TMDB API token
# src/environments/environment.ts
```

```typescript
export const environment = {
  production: false,
  tmdb: {
    apiKey: 'your-tmdb-api-read-access-token',  // ← Paste your token here
    baseUrl: 'https://api.themoviedb.org/3',
    imageBaseUrl: 'https://image.tmdb.org/t/p/w200'
  }
};
```

### 3. Install & Run

```bash
# Install dependencies
npm install

# Start development server
ng serve

# Open in browser
# http://localhost:4200
```

The app will automatically reload when you modify source files.

### Build for Production

```bash
ng build
```

The build artifacts are stored in `dist/`. Production builds are optimized for performance with output hashing and budgets.

### Run Tests

```bash
ng test
```

---

## API Reference

This project uses the **TMDB API v3** endpoints:

| Endpoint | Description |
|----------|-------------|
| `GET /trending/movie/week` | Weekly trending movies |
| `GET /trending/tv/week` | Weekly trending TV shows |
| `GET /search/movie` | Search movies by query |
| `GET /search/tv` | Search TV shows by query |
| `GET /movie/{id}` | Movie details |
| `GET /tv/{id}` | TV show details |
| `GET /discover/movie?with_watch_providers=` | Movies by streaming provider |
| `GET /discover/tv?with_watch_providers=` | TV shows by streaming provider |
| `GET /movie/now_playing` | Movies currently in theatres |
| `GET /watch/providers/tv` | Available streaming providers |

---

## Contributing

1. **API keys** — Never commit `src/environments/environment.ts` (already gitignored). Use `environment.example.ts` as a template.
2. **Code style** — Follow the project's Prettier config (100 char width, single quotes).
3. **Components** — Prefer standalone components and Angular Signals over classic NgModules.

---

## License

This project is for demonstration and portfolio purposes. TMDB API usage is subject to [TMDB terms of service](https://www.themoviedb.org/terms-of-use).

---

Built with Angular 20
