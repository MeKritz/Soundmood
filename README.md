# Spotify Smart Playlist (Academic MERN Prototype)

A responsive React + Tailwind frontend with an Express + MongoDB backend.

## Features
- Mood-based playlist generation using mood, genre and language filters.
- Three interconnected screens: Dashboard, Generate, and Library / playlist details.
- Search, filtering and sorting in the saved-playlist library.
- CRUD: create, read, update and delete playlists.
- Dashboard analytics and success/error notifications.
- Demo song seed endpoint for a ready-to-test catalogue.

> This is an independent academic prototype, not an official Spotify product. It uses sample song metadata. To use real Spotify catalogue data or playback, integrate Spotify's official APIs and comply with their current developer terms and access restrictions.

## Requirements
- Node.js 18+
- MongoDB local instance or MongoDB Atlas connection string

## Run backend
```bash
cd backend
cp .env.example .env
npm install
npm run seed
npm run dev
```
Set `MONGO_URI` in `backend/.env`. The API runs at `http://localhost:5000`.

## Run frontend (new terminal)
```bash
cd frontend
npm install
npm run dev
```
Open the Vite URL shown in the terminal. The Vite development server proxies `/api` to port 5000.

## API overview
- `GET /api/health`
- `GET /api/songs?mood=Happy&genre=Pop&language=English&search=...`
- `POST /api/playlists/generate` — returns matching sample tracks; does not save.
- `GET /api/playlists?search=...&mood=...&sort=...`
- `GET /api/playlists/:id`
- `POST /api/playlists`
- `PUT /api/playlists/:id`
- `DELETE /api/playlists/:id`
- `GET /api/analytics`

The prototype uses a demo user ID for simplicity. For production, add real authentication, authorization, rate limiting, request logging, secure secrets management and tests.
