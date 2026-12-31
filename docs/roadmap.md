# Full Stack Open -> Task Tracker Roadmap

## Setup Checklist (Dec 27–31, 2026)
- [x] **Dec 27:** Verify toolchain (`git`, `node`, `npm`), initialize `task-tracker` repo, `.gitignore`, `README.md`, and `docs/`.
- [ ] **Dec 27 (Manual):** Ensure `fso-exercises` and `task-tracker` repositories are created on GitHub.
- [x] **Dec 28 (`fso-exercises`):** Complete FSO Part 0 (sections 0.1–0.6) and sequence diagram exercises.
- [x] **Dec 29 (`task-tracker`):** Create [architecture.md](architecture.md) (core entities `TimeSlot`, `TopicLog`, `StreakSummary`, state transitions, and Mermaid sequence diagrams).
- [x] **Dec 30 (`task-tracker`):** Create [api-contract.md](api-contract.md) and [wireframe.md](wireframe.md) (1-screen MVP layout, component hierarchy, and Jan 1 seed schedule).
- [ ] **Dec 31 (Final):** Commit and push `docs/` to GitHub so you are ready to scaffold `frontend/` on Jan 1.

---

## Full Work Plan (Starting January 1, 2027)

### Phase 1: Static Frontend & Core Toggle (Jan 1–7 | FSO Part 1)
- **Goal:** Working 1-screen Daily Timetable UI with local state.
- **Tasks:**
  - Scaffold `frontend/` with Vite + React.
  - Build core components: `DailyHeader`, `StreakBadge`, `SlotList`, `SlotCard`.
  - Load sample daily slots (AI/ML, DevOps, FSO) and implement the one-click **Mark as Done** toggle with `useState`.

### Phase 2: Topic Logger, Reschedule & Mock API (Jan 8–14 | FSO Part 2)
- **Goal:** Full MVP workflow backed by a mock REST API.
- **Tasks:**
  - Add **Concept/Topic Logger** inside each slot (course tag + topics covered + short notes).
  - Add **Reschedule** action for missed/pending slots (move to a new time/date).
  - Compute **Streak** and daily completion percentage dynamically.
  - Connect to `json-server` (`db.json`) via `axios` so changes persist across refreshes.

### Phase 3: Real Backend & MongoDB (Jan 15–28 | FSO Part 3)
- **Goal:** Production-structured Node.js + Express + MongoDB backend.
- **Tasks:**
  - Scaffold `backend/` with Express, CORS, and environment config.
  - Create Mongoose models (`TimeSlot`, `TopicLog`, `DailySummary`).
  - Implement REST endpoints (`/api/slots`, `/api/slots/:id/complete`, `/api/slots/:id/reschedule`, `/api/slots/:id/logs`) with validation and centralized error-handling middleware.
  - Deploy v1 full-stack app to a cloud host (e.g., Render / Fly.io) to verify live connectivity.

### Phase 4: Backend Testing & User Auth (Jan 29–Feb 11 | FSO Part 4)
- **Goal:** Multi-user accounts and automated API test suite.
- **Tasks:**
  - Write unit & integration tests (`node:test` + Supertest) for slot completion, topic logging, and rescheduling.
  - Add `User` model, `bcrypt` password hashing, and JWT authentication.
  - Scope all slots, logs, and streaks to the logged-in user.

### Phase 5: Frontend Auth & E2E Testing (Feb 12–18 | FSO Part 5)
- **Goal:** Secure login flow and end-to-end confidence.
- **Tasks:**
  - Build Login / Register UI and attach JWTs to API requests.
  - Write React component tests (Vitest + React Testing Library).
  - Write Playwright E2E tests covering: *Login -> Mark slot done -> Log AI/ML topic -> Reschedule missed slot*.

### Phase 6: Multi-Page App & State Management (Feb 19–Mar 4 | FSO Part 6 & 7)
- **Goal:** Portfolio-grade UX and scalable client state.
- **Tasks:**
  - Add React Router views: **Today**, **Weekly Timetable**, **Topic History** (filterable by AI/ML, DevOps), and **Streak Analytics**.
  - Introduce React Query or Redux Toolkit for clean server-state caching and optimistic updates.
  - Polish responsive styling (Tailwind CSS or a clean UI library).

### Phase 7: CI/CD & Containerization (Mar 5–18 | FSO Part 11 & 12)
- **Goal:** Automated quality gates and reproducible environments.
- **Tasks:**
  - **GitHub Actions (Part 11):** Run lint, backend tests, frontend tests, and production build on every PR and push to `main`.
  - **Docker (Part 12):** Add `Dockerfile`s for `frontend/` and `backend/` plus a root `docker-compose.yml` (frontend + backend + MongoDB) for one-command startup.

### Phase 8: Enterprise Evolution & TypeScript (Mar 19+ | FSO Part 9 & Beyond)
- **Goal:** Transition from personal tracker to an enterprise-ready timeline service.
- **Tasks:**
  - Migrate backend and frontend to **TypeScript**.
  - Build **Recommended Timelines**: template schedules and smart rescheduling suggestions when a user misses a block.
  - Add production hardening (rate limiting, structured logging, health checks, and team/workspace sharing).
