# Spotify Enhanced Application – Requirements

## 1. Project features
- Advanced mood-based recommendations using mood, desired feeling/intention, genre, language, and listening activity.
- Playlist creation, viewing, editing, deleting, searching, filtering, and sorting.
- Dashboard analytics.
- Shared subscription-group demo with a subscription ID, member invitations, seat tracking, invitation acceptance simulation, and member removal.
- Three or more interconnected React screens, including Dashboard, Mood Studio, Library, and Shared Premium.

## 2. Software prerequisites
- Node.js 18 or later (LTS recommended).
- npm (included with Node.js).
- MongoDB Community Server running locally, or a MongoDB Atlas connection string.
- A modern browser (Chrome, Edge, Firefox, or Safari).
- Code editor such as Visual Studio Code (recommended).

## 3. Technology stack
- Frontend: React, Vite, React Router, Axios, Tailwind CSS.
- Backend: Node.js, Express.js.
- Database: MongoDB with Mongoose.
- Data exchange: JSON over REST APIs.

## 4. Backend setup
1. Open a terminal in the `backend` folder.
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Set `MONGO_URI` to your MongoDB connection string.
5. Run `npm run seed` to insert sample songs (if the seed script is provided).
6. Run `npm run dev` to start the API server.

Example `.env`:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/spotify_smart_playlist
CLIENT_ORIGIN=http://localhost:5173
```

## 5. Frontend setup
1. Open a second terminal in the `frontend` folder.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open the local URL printed by Vite (commonly http://localhost:5173).

## 6. Functional acceptance checklist
- Dashboard opens and displays analytics.
- User can choose a mood and a desired emotional intention.
- User can choose a listening activity.
- Playlist generation returns matching sample songs.
- User can save, view, edit, and delete playlists.
- Library search, filters, and sorting work.
- User can create a demo subscription group and receive a subscription ID.
- User can invite a member, simulate invitation acceptance, and remove a member.
- Seat limits are enforced by the backend.
- API validation and error messages are displayed.

## 7. Important scope and limitations
- This is an academic prototype using sample catalogue data; it does not stream copyrighted Spotify music.
- The shared subscription feature is a membership-management simulation. It does not collect payments or grant real Spotify Premium.
- A production implementation needs real authentication, secure password handling, verified invitation flows, billing-provider integration, plan eligibility checks, and server-side entitlement enforcement.
- Spotify brand assets and official APIs should only be used in accordance with Spotify's current developer terms and branding guidelines.
