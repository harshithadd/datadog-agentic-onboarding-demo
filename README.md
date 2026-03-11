# test-react-app

A minimal React application created specifically to test and demonstrate **Datadog's Agentic Onboarding CLI** — an AI-driven setup experience that automatically instruments web apps for Error Tracking, Real User Monitoring (RUM), and Product Analytics directly from your terminal.

---

## Why This Exists

Datadog launched an agentic onboarding flow where a single CLI command can:

- Detect your project's framework (React, Next.js, Vue, etc.)
- Create a RUM application in Datadog on your behalf
- Install the right SDK packages
- Write all instrumentation code into the correct files
- Add a test error button so you can verify everything end-to-end

This repo was created as a clean, lightweight target app to test that flow — specifically for **Error Tracking** instrumentation on `datad0g.com` (Datadog's internal staging environment).

---

## What the CLI Did

Running this command against this repo:

```bash
npx github:DataDog/ai-setup-cli#latest --product error-tracking --site=datad0g.com
```

The agent automatically made the following changes:

### 1. Installed Datadog SDK packages (`package.json`)
```json
"@datadog/browser-rum": "^6.30.1",
"@datadog/browser-rum-react": "^6.30.1"
```

### 2. Initialized RUM in `src/index.js`
```js
import { datadogRum } from '@datadog/browser-rum';

datadogRum.init({
    applicationId: 'c7e2f3aa-358b-4f05-b401-8e00021e3db1',
    clientToken: 'pub8d8db3885716a157d8d4752cea6570c7',
    site: 'datad0g.com',
    service: 'test-react-app',
    env: 'production',
    sessionSampleRate: 100,
    sessionReplaySampleRate: 20,
    trackUserInteractions: true,
    trackResources: true,
    trackLongTasks: true,
    defaultPrivacyLevel: 'mask-user-input',
});
```

### 3. Wrapped the app with `<ErrorBoundary>` in `src/App.js`
Uses `@datadog/browser-rum-react` to catch React errors and forward them to Datadog Error Tracking automatically.

### 4. Added a test error button
A button that throws `Datadog Setup Verification Test Error` — so you can immediately trigger a real error and confirm it appears in Datadog.

---

## How to Test This Yourself

### Prerequisites
- Node.js 16+
- Access to `datad0g.com` (Datadog internal staging)
- Datadog Agentic Onboarding enabled for your org — request access in **#agentic-onboarding**

### Step 1 — Clone and install

```bash
git clone <this-repo-url>
cd test-react-app
npm install
```

### Step 2 — Run the app

```bash
npm start
```

Opens at `http://localhost:3000`

### Step 3 — Trigger a test error

Click the **"Datadog Test Error"** button on the page.

You'll see an error overlay in the browser — that's expected in development mode. The error is simultaneously captured by the Datadog RUM SDK and sent to Datadog.

### Step 4 — Verify in Datadog

**Error Tracking:**
```
https://app.datad0g.com/error-tracking?query=@application.id:c7e2f3aa-358b-4f05-b401-8e00021e3db1
```

**RUM Explorer (sessions, page views, interactions):**
```
https://app.datad0g.com/rum/explorer
```
Filter by: `@application.id:c7e2f3aa-358b-4f05-b401-8e00021e3db1`

Allow 1–2 minutes for data to appear after triggering the error.

---

## Want to Re-Run the Agentic Onboarding CLI?

If you want to test the CLI flow from scratch on a fresh project:

```bash
# Clone a clean React app
git clone git@github.com:aaronddog/test-react-app.git
cd test-react-app

# Run the agentic onboarding CLI
npx github:DataDog/ai-setup-cli#latest --product error-tracking --site=datad0g.com
```

You can substitute `error-tracking` with:
- `rum` — Real User Monitoring
- `product-analytics` — Product Analytics
- `llm-obs` — LLM Observability

---

## Project Structure

```
test-react-app/
├── public/
│   └── index.html              # HTML shell
├── src/
│   ├── index.js                # RUM SDK initialization (added by CLI)
│   └── App.js                  # ErrorBoundary + test error button (added by CLI)
├── package.json                # Dependencies including @datadog/browser-rum
├── package-lock.json           # Lock file (required for CLI framework detection)
└── .gitignore
```

---

## Key Takeaway

The traditional path to instrument a React app for Datadog Error Tracking involves reading docs, navigating the Datadog UI to create a RUM app, copying credentials, installing packages, and writing boilerplate code — roughly 10–15 minutes.

The agentic CLI does all of that in a single command, in under 30 seconds, without leaving the terminal.
