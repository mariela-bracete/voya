# VOYA — Personalized Travel Planner

VOYA is a course project supporting personalized destination discovery and a customizable three-day itinerary builder. The backend uses Node.js, Express and MongoDB Atlas with Mongoose. Recommendations are rule-based and explainable; no external LLM is required by the current backend.

## 1. Project structure

```text
voya/
├── README.md
├── frontend/
│   ├── index.html             # Open this file to run the interactive demo
│   ├── app.js
│   ├── config.js              # Optional API URL; local API is enabled automatically
│   └── styles.css
├── backend/
│   ├── data/
│   │   ├── destinations.json
│   │   └── activities.json
│   ├── models/
│   │   ├── Destination.js
│   │   ├── Activity.js
│   │   └── Trip.js
│   ├── routes/
│   │   ├── destinations.js
│   │   ├── activities.js
│   │   ├── recommendations.js
│   │   ├── itineraries.js
│   │   └── trips.js
│   ├── services/
│   │   ├── personalization.js
│   │   └── itinerary.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│   ├── seed.js
│   └── server.js
```

| Module | Responsibility |
|---|---|
| `server.js` | Express initialization, JSON parsing, CORS, route registration, MongoDB connection and health check |
| `seed.js` | Initialize destination/activity indexes, insert or update records from JSON, verify counts and disconnect |
| `models/` | Mongoose document schemas |
| `routes/destinations.js` | Destination catalog retrieval |
| `routes/activities.js` | Activity catalog retrieval and destination filtering |
| `routes/recommendations.js` | Validate preferences and return ranked destinations |
| `routes/itineraries.js` | Validate preferences, retrieve catalog data and generate itinerary |
| `routes/trips.js` | Create, retrieve, update and delete saved trips; validate itinerary structure and recalculate totals |
| `services/personalization.js` | Interest matching, group and pace compatibility, destination ranking and explanations |
| `services/itinerary.js` | Activity ranking and itinerary scheduling |

## 2. Setup and execution

### Run the frontend demo

The frontend is static and requires no build step. Open `frontend/index.html` in a browser to use Discover, Itinerary, Budget, and Saved Trips. On `file://`, `localhost`, and `127.0.0.1`, it tries the API at `http://localhost:3000/api`; if the API is unavailable, the page displays the connection issue and continues with its local demo data. Preferences, favorites, itinerary edits, and saved trips stay in that browser on the current device. Destination photography is loaded from the internet.

The backend powers the live destination catalog, personalized recommendations, and generated itineraries when connected. Favorites and saved trips remain browser-local; the frontend does not call the shared `/api/trips` endpoints.

### Publish the website with Netlify

For the quickest public demo without using a terminal:

1. Sign in to [Netlify Drop](https://app.netlify.com/drop).
2. Drag the `frontend/` folder from Finder onto the page.
3. Share the public URL Netlify creates.

This manual upload won't update automatically when the code changes; drag the folder again to redeploy. For automatic deploys, import the GitHub repository through Netlify's **Add new site → Import an existing project** flow. The [`netlify.toml`](./netlify.toml) file configures the `frontend/` directory as the publish folder, and Netlify can connect to a private GitHub repository without making its code public.

Netlify works as a standalone demo without any API configuration. To connect it to a separately hosted backend, set `apiBaseUrl` in [`frontend/config.js`](./frontend/config.js) to the backend's public HTTPS URL ending in `/api`, then redeploy. The backend must allow requests from the site's origin and have its database connected. A visitor's browser cannot reach your computer's `localhost`. The current backend has unauthenticated shared trip-management routes; do not expose those routes publicly without adding authentication and per-user access controls.

Each visitor's preferences, favorites, itinerary edits, and saved trips are stored in that visitor's browser; they are not shared across visitors or devices.

### Prerequisites

- Node.js 22 LTS or newer compatible release, with npm.
- MongoDB Atlas database (or a compatible MongoDB instance).
- Git for team collaboration.
- Atlas database user with read/write access to the development database and an authorized client IP address.

### Dependencies

Versions declared in `backend/package.json`:

| Dependency | Version range | Purpose |
|---|---|---|
| express | ^5.3.0 | HTTP server and routing |
| mongoose | ^9.13.1 | MongoDB access and schemas |
| dotenv | ^18.0.10 | Environment configuration |
| cors | ^2.8.6 | Cross-origin frontend requests |

Node's built-in `crypto` module generates preference fingerprints; no additional installation is required.

### Install and configure

From the repository root:

```bash
cd backend
npm ci
cp .env.example .env
```

If no lockfile is present, use `npm install` instead. Edit `.env` locally:

```dotenv
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-host>/<database-name>
PORT=3000
```

Replace placeholders with your own connection details. URL-encode special characters in credentials. Do not commit `.env`, share credentials in GitHub issues, or expose the connection string to browser JavaScript. Each teammate should use a separately provisioned database user or their own development database.

### Seed the database

```bash
node seed.js
```

The script uses `updateOne` with `upsert: true` and `runValidators: true`, keyed by the catalog `id`. Rerunning it updates matching records and inserts missing ones; it does not clear saved trips or remove obsolete catalog records. The supplied JSON datasets contain 37 destinations and 222 activities (verify these counts against the final repository). Data are synthetic project examples, not live travel inventory or prices.

### Start the backend

```bash
node server.js
```

Expected logs include `Successfully connected to MongoDB` and `VOYA server running on http://localhost:3000`. Keep this terminal running. In another terminal:

```bash
curl -i http://localhost:3000/api/health
```

Expected HTTP 200 response:

```json
{"application":"VOYA","server":"running","database":"connected"}
```

A running server with a disconnected database returns 503. If the initial database connection fails, the process exits. Check the URI, database credentials and Atlas network access. The current package does not define a start or seed npm script; use the direct Node commands above. `npm test` is a placeholder, not the functional test suite.

## 3. API reference

Base URL: `http://localhost:3000/api`. Send JSON request bodies with `Content-Type: application/json`. Catalog IDs are strings such as `lisbon`; saved trip IDs are MongoDB `_id` values. Do not interchange them.

| Method | Path (relative to base URL) | Success | Response |
|---|---|---|---|
| GET | `/health` | 200 | Application/server/database status |
| GET | `/destinations` | 200 | Array of destination documents, sorted by name |
| GET | `/destinations/:id` | 200 | Destination document |
| GET | `/activities` | 200 | Array of activity documents, sorted by name |
| GET | `/activities?destinationId=lisbon` | 200 | Filtered activity array (same endpoint) |
| GET | `/activities/:id` | 200 | Activity document |
| POST | `/recommendations/destinations` | 200 | Preferences, count and ranked destination array |
| POST | `/itineraries/generate` | 200 | Generated itinerary (not saved automatically) |
| POST | `/trips` | 201 | Newly saved trip document |
| GET | `/trips` | 200 | `{totalTrips, trips}` sorted by most recently updated |
| GET | `/trips/:id` | 200 | Saved trip document |
| PUT | `/trips/:id` | 200 | Updated trip document |
| DELETE | `/trips/:id` | 200 | `{message: "Trip deleted successfully"}` |

There are 12 distinct method/path operations, counting the activity query filter as part of the list operation.

### Catalog responses

Destination documents include catalog fields such as `id`, `name`, `country`, `region`, `budget`, `image`, `alt`, `interests`, `bestFor`, `description`, `match`, `estimatedCosts`, `starterDays` and `areas` in the supplied dataset. `estimatedCosts` includes accommodation, transport, food and other costs. Activity documents include `id`, `destinationId`, `name`, `category`, `duration`, `durationHours`, `cost`, `description`, `suggestedSlot`, `interests` and `suitability` in the supplied dataset. Exact serialization depends on the Mongoose schemas. Image paths refer to frontend assets; the frontend must provide these files.

### Shared preference inputs

| Field | Type / allowed values | Default |
|---|---|---|
| interests | Array of strings | `[]` |
| travelGroup | `None`, `Solo`, `Couple`, `Family`, `Friends` | `None` |
| tripPace | `Relaxed`, `Balanced`, `Packed` | `Balanced` |
| budget | `Any`, `Value`, `Moderate`, `Premium` | `Any` |

Enum values are case-sensitive at the API boundary. Interest matching trims and lowercases strings. No traveler-count input is consumed by these endpoints.

### POST /recommendations/destinations

Example body:

```json
{"interests":["Culture","Food"],"travelGroup":"Couple","tripPace":"Relaxed","budget":"Value"}
```

Response structure (field notation, not literal JSON):

```text
preferences: { interests, travelGroup, tripPace, budget }
totalRecommendations: number
recommendations: [
  { ...destinationFields,
    personalization: {
      interestMatches, travelGroup, tripPace, estimatedBaseCost,
      budgetMatch, totalActivities, groupCompatibleCount,
      paceCompatibleCount, dailyHours, explanation
    }
  }
]
```

`budgetMatch` is true/false for a selected category, or null for no budget preference. The array is already ranked; preserve its order in the UI. Invalid preferences return 400.

### POST /itineraries/generate

```json
{"destinationId":"lisbon","interests":["Culture","Food"],"travelGroup":"Couple","tripPace":"Relaxed","budget":"Value"}
```

`destinationId` is required. Invalid inputs return 400; a missing catalog destination returns 404. Generation does not insert or overwrite a saved trip.

Core response fields observed in the functional tests and save contract:

```text
destinationId, destinationName
preferences: { interests, travelGroup, tripPace, budget }
days: [ { day, activities: [activity objects], totalHours, totalCost } ]
summary: { numberOfDays, dailyHoursLimit, targetActivities,
           totalActivities, totalActivityHours, totalActivityCost, targetMet }
explanation
```

Use the full returned object rather than reconstructing activities from display labels. Additional generator-specific fields and exact explanation type should be checked against the live response before UI integration.

### POST /trips — save

Send the generated itinerary with a user-selected `tripName`. Accepted fields: `destinationId`, `destinationName`, `tripName`, `preferences`, `summary`, `days`, `explanation`, `isCustomized` (defaults to false). The server calculates `preferenceFingerprint` and recalculates daily and trip totals. A successful response is the saved document, including `_id` and `preferenceFingerprint`.

A duplicate returns HTTP 409:

```text
{ message: "A trip with these preferences already exists", existingTrip: <saved trip document> }
```

Use `existingTrip._id` to reopen the existing trip; do not retry the same POST indefinitely. The duplicate check is based on destination and preferences, not trip name or selected activities.

### GET /trips and GET /trips/:id — reopen

The list returns `{totalTrips, trips}`. Use the selected trip's `_id` to retrieve its full saved document. Restore preferences, days and customization state from that document rather than generating a replacement itinerary.

### PUT /trips/:id — customize

Only `tripName` and `days` are accepted for modification. Send the complete three-day array when editing activities, including empty days. Other fields are ignored. The server recalculates totals, sets `isCustomized` to true, and returns the updated document. Preferences and the fingerprint remain unchanged. The existing explanation is retained, so the UI should identify it as the original recommendation explanation if activities have changed.

### DELETE /trips/:id

Returns HTTP 200 with `{"message":"Trip deleted successfully"}`. Subsequent retrieval of that ID returns 404. Confirm deletion in the UI before sending the request.

### Error handling

| Status | Meaning |
|---|---|
| 400 | Invalid request, itinerary structure, preferences or malformed MongoDB ID |
| 404 | Requested destination, activity or saved trip not found |
| 409 | Trip with matching preference fingerprint already exists |
| 500 | Unexpected server/database error |
| 503 | Health check reports disconnected database |

Route-level errors generally return `{message: string}`. Invalid enum responses also include `validOptions`; duplicate saves include `existingTrip`. The UI should handle non-JSON errors as well (e.g., malformed JSON or unmatched routes).

## 4. Personalization and persistence methodology

Destination ranking is lexicographic, not a weighted score: (1) number of distinct matching interests, (2) group-compatible activity count, (3) count of group-compatible activities individually within the daily duration limit, (4) budget category match, (5) lower estimated base destination cost. `None` accepts all travel groups. Explanations expose relevant matching criteria. Individual activity compatibility does not guarantee that all activities can fit into one itinerary.

| Pace | Maximum activity hours/day | Target activities across three days |
|---|---:|---:|
| Relaxed | 4 | 3 |
| Balanced | 6 | 5 |
| Packed | 8 | 7 |

The itinerary generator prioritizes interest alignment and uses compatible activity inventory and pace constraints. Targets are not guarantees. Budget is not a hard spending cap. Costs are activity estimates, not a complete trip price. The save/update validator requires three sequential days, unique activity IDs, positive finite durations, nonnegative finite costs and daily hours within the pace limit. Empty days are allowed. Totals and `targetMet` are recomputed.

The SHA-256 fingerprint combines destination ID, deduplicated/sorted/lowercased/trimmed interests, travel group, trip pace and budget. Generation and persistence are separate operations, protecting saved edits from ordinary regeneration.

## 5. Frontend integration guide

1. Load destinations or submit preferences to the recommendation endpoint.
2. Render ranked results and personalization explanations.
3. Generate an itinerary for the selected destination with the same preferences.
4. Display days, activity details, estimated costs, hours and target status.
5. Save the returned itinerary with a trip name; handle 409 by offering to reopen the existing trip.
6. Restore saved trips from GET endpoints. For edits, send the full updated days array using PUT and render the server response.
7. Ask for confirmation before replacing a customized itinerary or deleting a saved trip. A confirmed replacement of activities for the same saved trip can use PUT; it will still be marked customized. A new preference set requires a new generated itinerary and save operation.
8. Maintain loading, success, empty and error states. Keep frontend assets and responsive styling aligned with Figma.

Example browser helper:

```javascript
const API = 'http://localhost:3000/api';
async function api(path, method = 'GET', body) {
  const response = await fetch(`${API}${path}`, {
    method,
    ...(body !== undefined ? {
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    } : {})
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw Object.assign(new Error(data.message || `HTTP ${response.status}`), {
      status: response.status, data
    });
  }
  return data;
}
const preferences = {
  interests: ['Culture', 'Food'], travelGroup: 'Couple',
  tripPace: 'Relaxed', budget: 'Value'
};
const ranked = await api('/recommendations/destinations', 'POST', preferences);
const itinerary = await api('/itineraries/generate', 'POST', {
  destinationId: 'lisbon', ...preferences
});
const saved = await api('/trips', 'POST', {
  ...itinerary, tripName: 'Lisbon Test Trip'
});
```

The frontend can be opened directly as a static page; Express does not serve the frontend files. For local API mode, start the backend after configuring MongoDB, then open `frontend/index.html`. For Netlify API mode, configure the public API URL in `frontend/config.js` and redeploy. Do not include MongoDB credentials in frontend code.

## 6. Backend testing evidence — December 4, 2026

Functional API tests were executed against the local Node server connected to MongoDB. The following results are based on recorded terminal outputs, not a newly executed automated suite.

| Scenario | Observed result | Status |
|---|---|---|
| Server startup | MongoDB connected; server listening on port 3000 | Pass |
| Itinerary input validation | 6/6 expected status codes: invalid destination 404; missing destination, invalid interests type, group, pace and budget 400 | Pass |
| Empty trip collection | `totalTrips: 0`, `trips: []` | Pass |
| Itinerary generation | HTTP 200; Lisbon, 3 activities | Pass |
| Save trip | HTTP 201; preferences and fingerprint returned | Pass |
| Retrieve saved trip | HTTP 200; correct ID, name, three days, preferences and three activities | Pass |
| Duplicate save | HTTP 409; trip count unchanged at 1 | Pass |
| Customize trip | HTTP 200; activities reduced from 3 to 2; 5 hours, cost 124; customized true | Pass |
| Preserve customized trip | New suggestion 3 activities; saved trip remains 2; fingerprint and complete saved document unchanged | Pass |
| Trip validation | 5/5 expected status codes; saved document unchanged | Pass |
| Delete trip | HTTP 200; count 1 to 0; deleted ID returns 404 | Pass |

Trip validation cases: empty payload (400), invalid destination ID structure (400), invalid days (400), malformed trip ID (400), nonexistent trip (404). These tests establish behavior for the tested inputs, not exhaustive validation coverage.

Lisbon relaxed itinerary before customization: Day 1 Belém monuments by the Tagus (3 hours, cost 42); Day 2 Alfama storytelling walk (3 hours, cost 48); Day 3 Mercado da Ribeira tasting (2 hours, cost 76). Total: 8 activity hours and estimated activity cost 166. Removing Day 1 produced 5 hours and cost 124, confirming server-side recalculation.

Earlier pace comparison recorded in project testing: Relaxed 3 activities / 8 hours; Balanced 4 / 10.5 hours; Packed 5 / 17.5 hours. Targets were 3, 5 and 7 respectively. The higher pace options did not meet their activity-count targets in that test; the UI should display actual counts and avoid promising targets. No overall pass percentage is claimed because the test groups overlap. Frontend end-to-end testing remains pending.

## 7. Scope and limitations

- Academic prototype using synthetic catalog data; no live availability, booking, weather or hotel-specific API in the reviewed backend.
- Fixed three-day itinerary; no traveler-count pricing or hard budget cap.
- No authentication or per-user trip isolation. All users of the same backend/database can access the same saved trips. Use only trusted development environments; do not deploy publicly as-is.
- Duplicate prevention is an application-level lookup before insert; concurrent requests may require a unique database index and duplicate-key handling (schema not reviewed).
- Save/update validation checks submitted activity IDs, durations and costs structurally but does not independently verify every activity against the destination catalog or canonical prices. Travel group and budget enum validation is explicit in generation/recommendation routes; persistence enforcement also depends on the model schema.
- Exact Mongoose schema constraints and generator-specific response fields require verification against the final model and itinerary service files. This documentation uses the reviewed routes, catalog data and recorded tests.

## 8. Team handoff and final submission

Use a private GitHub repository for collaboration. Commit source code, datasets, lockfile, README, `.env.example` and frontend media. Exclude `.env`, `node_modules`, logs and local OS files. Verify staged files before pushing. Share database access separately through Atlas, not through the repository. After integration, update this README with the frontend setup command, actual UI file structure and end-to-end test results. Submit a ZIP of the integrated implementation and media to Canvas, excluding credentials and installed dependencies.
