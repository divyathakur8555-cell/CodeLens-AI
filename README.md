# AI Code Review Assistant

A full-stack internship project built with React, Tailwind CSS, Express, PostgreSQL, JWT, ESLint and the OpenAI API.

## Scope
- Paste code or upload source files.
- No GitHub repository integration (excluded from the internship brief).
- JavaScript static analysis with ESLint; Python/other languages receive AI review only until language-specific analyzers are added.
- Review history is private to each authenticated user.

## Requirements
- Node.js 20+
- PostgreSQL 15+
- OpenAI API key

## Setup

### 1. Database
Create a PostgreSQL database named `code_review_assistant`, then run:
```bash
psql -d code_review_assistant -f server/db/schema.sql
```

### 2. Backend
```bash
cd server
cp .env.example .env
npm install
npm run dev
```
Fill in `DATABASE_URL`, `JWT_SECRET`, and `OPENAI_API_KEY` in `.env`.

### 3. Frontend
```bash
cd client
npm install
npm run dev
```
Open the Vite URL (normally http://localhost:5173).

## API
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `POST /api/reviews` (JSON code or multipart file upload)
- `GET /api/reviews`
- `GET /api/reviews/:id`
- `DELETE /api/reviews/:id`

## Important production notes
- Set a strong JWT secret and configure CORS to your deployed frontend origin.
- Add rate limiting, request-size limits, malware scanning and isolated execution before accepting untrusted files at scale.
- Never execute submitted code on the application server.
- OpenAI responses are treated as untrusted text and validated before storage.
- Configure HTTPS and managed secrets on deployment.
