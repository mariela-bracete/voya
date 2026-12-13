# VOYA with private accounts

## Run the full app

Use Node.js 22.12+ or 24 with npm and a running MongoDB server. Use a separate demo database. An older VOYA server connected to the same database could still expose saved trips.

From the extracted VOYA folder, open a terminal and run the following commands on macOS or Linux. The example uses MongoDB running locally.

```sh
cd backend
npm ci
export MONGO_URI=mongodb://127.0.0.1:27017/voya_accounts_demo
npm run seed
npm start
```

For Atlas, set MONGO_URI in backend/.env to your team's private connection string with a dedicated demo database name. Skip the export command above. On Windows, use the .env method or set $env:MONGO_URI in PowerShell. Keep credentials out of Git and slides.

Open http://localhost:3000 and select **Create account**. Use a sample email and a unique demo password of 12–128 characters. Never reuse a personal password. The site signs you in after registration. Use **Sign out** to end your session. Check http://localhost:3000/api/health if the browser cannot connect.

Opening frontend/index.html directly or dropping the frontend alone into Netlify runs a local preview without account functionality. Use the Express URL for the presentation. The same server supplies the frontend and API. Leave it running.

## Show the instructor what changed

1. Register Sofia in a regular browser window. In a separate private window register Daniel using another email address. Two normal tabs share one browser session.
2. As Sofia, favorite Kyoto and explore it. Set the total budget to $2,000. Remove the Gion tea ceremony and choose Save trip. The remaining balance should be $76.
3. Open Saved trips as Daniel. The trip and favorite should both be absent.
4. Sign out and sign back in as Sofia. Open Saved trips and choose Open itinerary. Check for four activities, $134 in activity costs, a $1,924 trip total and the Kyoto favorite.

Preferences and favorites sync to the signed-in account. Itinerary edits and cost overrides require Save trip. Reopen a saved trip from Saved trips after signing in. Unsaved itinerary edits expire on reload. The old shared records have no verified owner and remain hidden. No existing trip is claimed during registration.

## Verify the API

In backend, run `npm test` with a local MongoDB service on port 27017. For a different disposable MongoDB test instance set TEST_MONGO_URI. Tests create and remove a randomly named test database and require permission to do so. They check registration, logout, session expiry, anonymous access, ownership, duplicate handling, favorites and profile isolation.

## Share with the team

This folder is a complete replacement working copy based on the uploaded snapshot. Compare changes on a new branch before merging with newer team work. Do not copy .env, node_modules or credentials. Start the new server separately from older deployments.

This course demo uses password login. It has no email verification, password reset or single sign-on. Use HTTPS and NODE_ENV=production for secure cookies if hosting the integrated app. Before public deployment, review access controls, add account recovery, and configure request limits appropriate to the hosting environment.
