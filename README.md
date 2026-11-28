# Vayunexa AI

**Intelligent Air Quality. Healthier Living.**  
*AI-Powered Environmental Intelligence & Public Health Platform*

---

## 1. Project Introduction

**Vayunexa AI** is an environmental intelligence and public health platform built to help individuals, families, commuters, and neighborhood coordinators understand hyperlocal air quality and take actionable steps to reduce pollutant exposure. It pairs deterministic atmospheric and physiological compute models with server-side Google Gemini AI guidance across an accessible React 19 + Express 5 architecture.

---

## 2. Problem Statement

Urban populations frequently experience severe particulate and gaseous pollution spikes—especially during winter atmospheric temperature inversions when cold ground-level air traps vehicle and industrial emissions inside the human breathing zone. Existing air quality apps often display only a single citywide AQI number without:

1. Explaining thermal inversion trapping and multi-pollutant dynamics (`PM2.5`, `PM10`, `NO2`, `CO`, `O3`).
2. Tailoring daily outdoor schedules to vulnerable groups (asthmatic children, infants, elderly adults with cardiovascular risks).
3. Quantifying inhaled particulate dose across commute modes or routing commuters along cleaner corridors.
4. Providing practical, affordable indoor air quality (IAQ) guidance such as room-level CADR sizing and DIY filtration.
5. Coordinating neighborhood-level emission pledges and multilingual emergency advisories.

---

## 3. Proposed Solution

Vayunexa AI integrates five specialized modules in a decoupled full-stack application:

- **Hyperlocal Telemetry & Inversion Analytics:** Tracks 5 urban sectors, calculates EPA AQI categories and PM2.5 sub-indices, evaluates boundary-layer temperature inversions, renders native SVG heatmaps and sparklines, and provides interactive smog spike and solar-wind dispersion simulations.
- **AI-Powered Daily Routine Optimizer:** Combines vulnerability persona profiles with live zone telemetry on the backend using Google Gemini (`gemini-3.1-flash-lite`)—with an automatic deterministic heuristic fallback—to generate hour-by-hour exposure schedules and optimal outdoor windows.
- **Smart Commute Planner:** Uses Dijkstra shortest-exposure pathfinding across urban transit nodes and computes mode-by-mode inhaled PM2.5 dose (`µg`) and `CO2` footprint (`kg`) across 7 transport options.
- **Indoor Air Quality (IAQ) Center:** Calculates room volume, target Clean Air Delivery Rate (CADR) for 4 Air Changes per Hour (ACH), and 80% clearance duration, alongside inversion-aware window ventilation windows and DIY Corsi-Rosenthal Box instructions.
- **Community Impact Hub:** Tracks collective household pledges, computes cumulative `CO2` (`kg`) and `PM2.5` (`g`) averted, displays severity-coded alerts, and broadcasts multilingual AI-assisted emergency advisories in English, Hindi, Arabic (with RTL support), and Spanish.

---

## 4. Key Features

### A. Air Quality Intelligence Dashboard
- Multi-pollutant monitoring for `PM2.5`, `PM10`, `NO2`, `CO`, and `O3`
- US-EPA AQI category classification and color tokens
- Native SVG spatial smog heatmap across 5 urban monitoring zones
- 7-hour native SVG pollutant trend sparklines with `.sr-only` screen reader twins
- Atmospheric inversion risk modeling and interactive Smog Spike / Solar Wind Cleansing simulations

### B. AI-Powered Daily Routine Optimizer
- 6 vulnerability & lifestyle personas (Asthmatic Child & Family, Newborn Infant & Nursing Mother, Elderly Relative, Daily Urban Commuter, School Run Coordinator, Community Resilience Coordinator)
- Optimal outdoor activity window identification
- Hour-by-hour exposure mitigation schedule with predicted AQI, dispersion factor, and health notes
- Server-side Gemini AI generation with deterministic heuristic fallback

### C. Smart Commute Planner
- Dijkstra clean-corridor pathfinder minimizing cumulative exposure (`distanceKm × exposureRate`)
- Multi-modal comparison across Underground Metro, Electric City Bus, Diesel Transit Bus, Bicycle/E-Bike, Walking, Electric Vehicle (HEPA), and Gasoline Car
- Per-trip duration, inhaled PM2.5 dose (`µg`), `CO2` emissions (`kg`), health risk rating, and clinical advisory

### D. Indoor Air Quality Center
- Interactive Floor Area (`m²`) and Purifier CADR (`m³/h`) controls per room (Nursery, Living Room, Elderly Suite, Kitchen)
- Real-time target CADR (4 ACH), effective ACH, 80% clean time, and CADR deficit alerts
- Inversion-aware window ventilation timetable
- Low-cost DIY purification guides including the Corsi-Rosenthal Box

### E. Community Impact Hub
- Interactive neighborhood pledges with live progress bars
- Collective `CO2` (`kg`) and `PM2.5` (`g`) reduction counters
- Emergency and warning alert banners with acknowledgment controls
- Multilingual AI emergency broadcast generator (`EN`, `HI`, `AR` with automatic RTL layout, `ES`)

---

## 5. Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React 19, TypeScript 5.7, Vite 6 | Strict typed UI shell & fast HMR bundling |
| Styling | Tailwind CSS v4 | Responsive environmental SaaS UI (`#123B32`, `#10B981`, `#F7FAF8`, `#38BDF8`) |
| Visualizations | Native SVG + `.sr-only` twins | Zero heavy chart dependencies, WCAG 2.2 AA accessible |
| Backend | Node.js, Express 5 | REST API, static SPA serving, defensive middleware |
| AI | `@google/generative-ai` (`gemini-3.1-flash-lite`) | Server-side routine & emergency advisory synthesis |
| Security | Helmet, CORS, `express-rate-limit` | CSP headers, origin allowlist, 15 KB JSON cap, 30 req/min limit |
| Persistence | LocalStorage (`storageService.ts`) + `firestore.rules` | Offline-first client state + per-user Firestore security ruleset |
| Quality & Testing | Oxlint, Vitest, Testing Library, JSDOM | Static analysis and 7 automated test suites (78 tests) |

---

## 6. System Architecture

```text
Browser (React 19 + TypeScript + Tailwind CSS v4)
 ├── AppContext + storageService (safeParse<T> LocalStorage persistence)
 ├── Custom Hooks (useAirAnalytics, useExposureRouting)
 ├── Pure Compute Engine (src/lib/compute/*)
 │    ├── aqiBreakpoints.ts   (EPA categories & PM2.5 linear interpolation)
 │    ├── meteorology.ts      (Inversion lapse rate & community offsets)
 │    ├── dijkstraRouter.ts   (Lowest-exposure graph pathfinder)
 │    ├── commuteDose.ts      (Multi-modal inhaled PM2.5 dose & CO2)
 │    └── cadrCalculations.ts (Room volume, 4 ACH CADR, 80% decay time)
 └── apiService (/api/health, /api/routine-insights, /api/emergency-advisory)
        │
        ▼
Backend Gateway (Express 5 — server.ts)
 ├── server/middleware.ts     (Helmet CSP, dynamic CORS, 30 req/min rate limiter, CWE-209 error handler)
 ├── server/validators.ts     (validateZone, validatePersona, sanitizeText)
 ├── server/cache.ts          (In-memory SHA-256 100-entry LRU cache)
 └── server/aiService.ts      (Gemini 3.1 Flash Lite client + deterministic heuristic fallback)
```

---

## 7. AI Integration

- **Strict Server-Side Custody:** `GEMINI_API_KEY` is read exclusively in `server/aiService.ts` and is never exposed in frontend code or `VITE_*` variables.
- **Endpoints:**
  - `POST /api/routine-insights`: Validates `persona` and `zone`, checks the SHA-256 cache, and calls `gemini-3.1-flash-lite` to return structured JSON matching `DailyRoutinePlan`.
  - `POST /api/emergency-advisory`: Validates `zone`, checks the SHA-256 cache, and generates a 2-sentence multilingual public safety broadcast.
- **Resilient Fallback:** When `GEMINI_API_KEY` is not set, in `test` mode, or if the upstream Gemini API fails, `server/aiService.ts` falls back transparently to `generateHeuristicRoutine()` or a deterministic emergency advisory string.

---

## 8. Algorithms Used

1. **US-EPA Piecewise Linear Interpolation (`calculatePM25SubIndex`):** Maps raw PM2.5 concentration (`µg/m³`) onto the 0–500 AQI scale across EPA breakpoint intervals.
2. **Boundary-Layer Inversion Modeling (`evaluateInversionRisk`):** Evaluates thermal lapse rate ($T_{\text{upper}} - T_{\text{ground}}$) and wind speed (`km/h`) to classify inversion trapping as `none`, `moderate`, or `severe`.
3. **Dijkstra Lowest-Exposure Pathfinding (`dijkstraLowestExposure`):** Minimizes cumulative route exposure $\sum (\text{distanceKm} \times \text{exposureRate})$ across the urban transit graph (`TRANSIT_GRAPH`) to prioritize underground metro and clean corridors over highway bottlenecks.
4. **Inhaled Particulate Dose (`calculateExposureDose`):** Computes microgram dose via $\text{Concentration} \times \text{Duration} \times \text{BreathingRate} \times (1 - \text{ProtectionFactor})$.
5. **Single-Compartment Mass-Balance Decay (`estimatePurificationTime`):** Estimates minutes to achieve target particulate reduction $\eta$ using $t = \left(-\ln(1 - \eta) \times \frac{V}{\text{CADR}}\right) \times 60$.

---

## 9. Installation Instructions

Prerequisites: **Node.js 20+** and **npm**.

```bash
# 1. Install dependencies
npm install

# 2. Create local environment file from template
cp .env.example .env
```

---

## 10. Environment Configuration

Edit `.env` based on `.env.example`:

| Variable | Scope | Required | Description |
|---|---|---|---|
| `GEMINI_API_KEY` | Backend | Optional | Google Gemini API key for live AI routine & advisory generation. Falls back to heuristic engine if omitted. |
| `PORT` | Backend | Optional | Express server port (defaults to `3001`). |
| `NODE_ENV` | Backend | Optional | `development`, `production`, or `test`. |
| `VITE_API_BASE_URL` | Frontend | Optional | Backend origin if hosted separately from the frontend. Leave blank when using Vite proxy or single-origin Express serving. |
| `VITE_FIREBASE_API_KEY` | Frontend | Optional | Firebase Web API key if connecting Firestore. |
| `VITE_FIREBASE_AUTH_DOMAIN` | Frontend | Optional | Firebase Auth domain (e.g. `vayunexa-ai.firebaseapp.com`). |
| `VITE_FIREBASE_PROJECT_ID` | Frontend | Optional | Firebase Project ID (e.g. `vayunexa-ai`). |
| `VITE_FIREBASE_STORAGE_BUCKET` | Frontend | Optional | Firebase Storage bucket. |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Frontend | Optional | Firebase Cloud Messaging sender ID. |
| `VITE_FIREBASE_APP_ID` | Frontend | Optional | Firebase App ID. |

### Gemini API Setup
1. Obtain an API key from Google AI Studio.
2. Set `GEMINI_API_KEY=your_actual_key` in `.env` (never prefix it with `VITE_`).

### Firebase / Firestore Setup (Optional)
1. Create a Firebase project and enable Firestore.
2. Deploy the included per-user isolation ruleset from `firestore.rules` (`/users/{userId}/{document=**}`).
3. Populate the `VITE_FIREBASE_*` keys in `.env`.

---

## 11. Local Development

Run the Express backend and Vite frontend dev server in two terminals:

```bash
# Terminal 1: Start Express 5 backend (Port 3001)
npm run server:dev

# Terminal 2: Start Vite frontend dev server (Port 5173, proxies /api -> http://localhost:3001)
npm run dev
```

Verify backend health at `http://localhost:3001/api/health` and open the app at `http://localhost:5173`.

---

## 12. Production Build

```bash
# Type-check and compile frontend bundle into dist/
npm run build

# Run static linter and full test suite
npm run lint
npm run test:run
```

Serve the compiled `dist/` bundle together with the API via Express:

```bash
NODE_ENV=production npm run server
```

---

## 13. Deployment Instructions

- **Full-Stack Node Hosting (Render, Railway, Fly.io, VM):**
  1. Set `GEMINI_API_KEY`, `NODE_ENV=production`, and `PORT` in your host's environment settings.
  2. Build command: `npm install && npm run build`
  3. Start command: `npm run server`
  4. Express serves both `/api/*` endpoints and the static SPA from `dist/`.
- **Frontend on Vercel (`vercel.json`):**
  1. `vercel.json` is preconfigured with `buildCommand: "npm run build"`, `outputDirectory: "dist"`, and SPA rewrites.
  2. Deploy your Express backend separately and configure `VITE_API_BASE_URL` in Vercel environment variables pointing to your backend URL (note `server/middleware.ts` allows `*.vercel.app` and `*.onrender.com` origins).

---

## 14. Future Improvements

- Live ingestion adapters for municipal government air-quality station APIs and household IoT particulate sensors
- Optional authenticated Firestore sync wiring for cross-device routine and room profile persistence
- Historical multi-day trend comparison and localized school/workplace advisory export
