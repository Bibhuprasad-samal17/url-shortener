**URL Shortener**

A minimal Node.js URL shortener that generates short IDs and redirects to original URLs. Uses MongoDB for persistence.

**Features**
- **Shorten URL**: Create short IDs for long URLs via an API endpoint.
- **Redirect**: Redirect requests for a short ID to the stored target URL and record visit timestamps.
- **Persistence**: Stores entries and visit history in MongoDB.

**Prerequisites**
- Node.js (v14+ recommended)
- npm
- A running MongoDB instance (default code uses a local MongoDB at `mongodb://127.0.0.1:27017/urlShortenerDB`).

**Quick Start**
- Install dependencies:

  `npm install`

- Start the app:

  `node index.js`

- The server listens on port `3000` by default: `http://localhost:3000`.

**Project Structure**
- **Files:**
  - [index.js](index.js) : Application entry point, sets up Express, MongoDB connection, and redirect route.
  - [connect.js](connect.js) : MongoDB connection helper (`connectTOMongoDB`).
  - [routes/url.js](routes/url.js) : Route for URL creation (`POST /url`).
  - [controllers/url.js](controllers/url.js) : Controller that handles short URL generation.
  - [models/url.js](models/url.js) : Mongoose schema and model for URL entries.
  - [views/](views/) : (empty / present for future templates)

**Configuration**
- The connection string is currently passed directly in [index.js](index.js). Change this value or refactor to use environment variables (recommended) when deploying.

**API**
- Create short URL
  - Endpoint: `POST /url`
  - Request JSON body:

    `{ "url": "https://example.com/long/path" }`

  - Response (success):

    `{ "id": "<shortId>" }`

  - Implementation: handled by `handleGenerateNewShortURL` in [controllers/url.js](controllers/url.js) which uses `shortid` to generate an 8-character ID and saves a document in the `URL` model defined in [models/url.js](models/url.js).

- Redirect
  - Route: `GET /:shortId`
  - Behavior: looks up the document by `shortId`, appends a `visitHistory` entry (timestamp), and redirects to the stored `redirectUrl`.
  - Implemented in [index.js](index.js).

**Data Model** (from [models/url.js](models/url.js))
- `shortId` (String, unique, required)
- `redirectUrl` (String, required) — target URL to redirect to
- `visitHistory` (Array of objects with `timestamp` numbers) — stores access times

**Examples**
- Create a short URL with curl:

  `curl -X POST -H "Content-Type: application/json" -d '{"url":"https://example.com"}' http://localhost:3000/url`

- After creating, visit `http://localhost:3000/<shortId>` in the browser to be redirected.

**Notes, Issues & TODOs**
- There is a small inconsistency in the code: the model uses `redirectUrl` (camelCase with lower `u`) but the redirect in [index.js](index.js) references `entry.redirectURL` (different capitalization). This will cause `undefined` on redirect and should be changed to `entry.redirectUrl`.
- The redirect route currently does not return a 404 when a `shortId` is not found — a check is commented out. Add a `if (!entry) return res.status(404).send('Short URL not found')` before calling `res.redirect(...)`.
- The MongoDB connection string is hard-coded in [index.js](index.js). Consider moving it to an environment variable (e.g., `MONGODB_URI`) and using `dotenv`.

**Suggested Improvements**
- Add validation and sanitization for the incoming `url` field.
- Add a web UI under `views/` for creating and listing short URLs.
- Add tests for controllers and routes.

**Contributing**
- Feel free to open issues or submit PRs. For small fixes (e.g., the `redirectUrl` property mismatch), create a branch, implement the fix, and open a PR.

**License**
- MIT (or choose your preferred license)
