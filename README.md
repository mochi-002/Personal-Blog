# Personal Blog

A server-rendered personal blog with a public section for reading
articles and an admin section for publishing, editing, and deleting
them. Articles are stored as JSON files on the filesystem, with
session-based admin authentication and no client-side JavaScript.
A solution to the [roadmap.sh Personal Blog project](https://roadmap.sh/projects/personal-blog).

**Live:** [Personal Blog](https://personal-blog-production-9032.up.railway.app/home)

## Requirements

- [Node.js](https://nodejs.org/) 18 or later
- npm

## Installation

```bash
git clone https://github.com/mochi-002/Personal-Blog.git
cd Personal-Blog
npm install
cp .env.example .env
```

Edit `.env` to set your own admin username, password, and session
secret before running in production.

## Usage

```bash
npm run dev
```

This runs the server directly from TypeScript via `tsx`, restarting
automatically on changes to `src/`.

Visit `http://localhost:3000` for the public blog (redirects to
`/home`), and `http://localhost:3000/login` for the admin section.

### Production build

```bash
npm run build
npm start
```

`npm run build` compiles the TypeScript source into `dist/`; `npm
start` runs the compiled output with plain `node`.

## Pages

| Path           | Access | Description                             |
| -------------- | ------ | --------------------------------------- |
| `/home`        | public | list of published articles              |
| `/article/:id` | public | article content and publish date        |
| `/login`       | public | admin login form                        |
| `/admin`       | admin  | dashboard — list, edit, delete articles |
| `/new`         | admin  | form to publish a new article           |
| `/edit/:id`    | admin  | form to edit an existing article        |

## Article fields

Each article is stored as its own file at `data/articles/<id>.json`:

| Field         | Description                                    |
| ------------- | ---------------------------------------------- |
| `id`          | Unique ID, generated at creation time          |
| `title`       | Article title                                  |
| `content`     | Article body                                   |
| `publishedAt` | Publication date, used for sorting and display |

## Project structure

```text
src/app.ts                                 Express app setup — middleware, view engine, routes
src/server.ts                              Entry point — starts the server
src/controller/guest.controller.ts         List and show published articles
src/controller/admin.controller.ts         Create, edit, delete articles
src/controller/auth.controller.ts          Login and logout
src/routes/                                Route definitions, mounted in app.ts
src/middleware/auth.middleware.ts          Session configuration
src/middleware/requireAuth.middleware.ts   Guards admin routes
src/middleware/logger.middleware.ts        Request logging
src/services/articleStore.services.ts      Reads/writes article JSON files
src/utils/                                 Shared types and date formatting
src/views/                                 EJS templates for every page
```

## Authentication

Admin routes are protected with a session cookie set on successful
login (`express-session`).
