# PainSignal

A Vite + React + TypeScript app that analyzes Reddit discussions to extract pain points and suggest product ideas.

## Getting started

1. Install dependencies
   - `npm install`
2. Configure environment variables
   - Copy `.env.example` to `.env`
   - Fill in the Firebase client config
   - Add server-side keys in Vercel project settings
3. Start the dev server
   - `npm run dev`

## Firebase setup

1. Create a Firebase project
2. Enable Authentication providers:
   - Google
   - Email/Password
3. Create a Firestore database (production mode)
4. Copy the Firebase web app config into `.env`
5. In Vercel, add `FIREBASE_SERVICE_ACCOUNT_KEY` with the full JSON (stringified)

## Deployment (Vercel)

- Add all server-side environment variables in Vercel project settings
- Set `ALLOWED_ORIGIN` to your deployed app URL

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Build for production
- `npm run preview` — Preview the production build
- `npm run lint` — Run ESLint
- `npm run typecheck` — TypeScript type check

## API

The app posts to `/api/analyze` with the following payload:

```json
{
   "subreddits": ["startups", "saas"],
   "keywords": ["frustrated", "slow"],
   "timeRange": "7d"
}
```

The Vercel serverless function uses Firebase Admin to verify auth tokens and stores results in Firestore.
# pain_points
