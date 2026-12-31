# System Architecture — Dynamic Timetable & Activity Tracker

## 1. High-Level Overview
The application follows a decoupled **Single Page Application (SPA)** architecture:
- **Client (`frontend/`):** React + Vite SPA handling daily slot rendering, one-click completion toggles, topic logging, and rescheduling UI.
- **Server (`backend/`):** Node.js + Express REST API (mocked via `json-server` in Part 2, replaced by Express + MongoDB in Part 3).
- **Database:** MongoDB (Mongoose ODM) storing time slots, topic logs, and user profiles (Part 4+).

```mermaid
flowchart LR
  User["User (Browser)"] -->|"SPA (React + Vite)"| API["Express REST API (/api)"]
  API -->|"Mongoose ODM"| DB[("MongoDB")]
```

---

## 2. Core Domain Entities

### `TimeSlot`
Represents a scheduled block on a specific date.
| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | `string` (ObjectId) | Unique identifier |
| `title` | `string` | Slot title (e.g., `"AI/ML: Neural Networks"`) |
| `category` | `enum` | `"AI/ML" \| "DevOps" \| "FullStack" \| "Other"` |
| `date` | `string` (`YYYY-MM-DD`) | Scheduled date |
| `startTime` | `string` (`HH:mm`) | 24h start time (e.g., `"09:00"`) |
| `endTime` | `string` (`HH:mm`) | 24h end time (e.g., `"10:30"`) |
| `status` | `enum` | `"pending" \| "done" \| "missed" \| "rescheduled"` |
| `completedAt` | `ISO8601 \| null` | Timestamp when marked done |
| `rescheduledFrom` | `string \| null` | Original `date` or `slotId` if rescheduled |
| `userId` | `string` | Owner reference (added in Part 4) |

### `TopicLog`
Captures the exact concepts/topics studied inside a `TimeSlot`.
| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | `string` (ObjectId) | Unique identifier |
| `slotId` | `string` | Reference to `TimeSlot` |
| `course` | `string` | Course/track tag (e.g., `"AI/ML"`, `"DevOps"`) |
| `topics` | `string[]` | List of concepts covered (e.g., `["Backpropagation", "Loss Functions"]`) |
| `notes` | `string` | Brief reflection or key takeaway |
| `createdAt` | `ISO8601` | Creation timestamp |

### `StreakSummary` (Computed / Cached)
Tracks daily consistency and completion rate.
| Field | Type | Description |
| :--- | :--- | :--- |
| `currentStreak` | `number` | Consecutive days with >= 1 completed slot (or >= threshold) |
| `longestStreak` | `number` | All-time best streak |
| `todayCompleted` | `number` | Slots marked `done` today |
| `todayTotal` | `number` | Total slots scheduled today |

---

## 3. TimeSlot State Transitions

```mermaid
stateDiagram-v2
  [*] --> pending
  pending --> done: One-click Mark as Done
  done --> pending: Undo / Toggle off
  pending --> missed: End of day / Past endTime
  missed --> rescheduled: Reschedule to new slot
  pending --> rescheduled: Reschedule early
  rescheduled --> done: Completed in new slot
```

---

## 4. Key Sequence Diagrams (FSO Part 0 Style)

### A. Mark Slot as Done + Log Concept/Topic
```mermaid
sequenceDiagram
  actor User
  participant UI as React SPA
  participant API as Express API
  participant DB as MongoDB

  User->>UI: Click "Mark as Done" on TimeSlot
  UI->>API: PATCH /api/slots/:id/complete { status: "done" }
  API->>DB: Update TimeSlot.status = "done", completedAt = now
  DB-->>API: Updated TimeSlot
  API->>DB: Recompute / fetch StreakSummary
  DB-->>API: StreakSummary
  API-->>UI: 200 OK { slot, streak }
  UI-->>User: Toggle turns green, StreakBadge increments

  User->>UI: Enter concepts ("Backprop", "Gradient Descent") & submit
  UI->>API: POST /api/slots/:id/logs { course, topics, notes }
  API->>DB: Insert TopicLog linked to slotId
  DB-->>API: Created TopicLog
  API-->>UI: 201 Created { log }
  UI-->>User: Topic tags appear inside SlotCard
```

### B. Reschedule a Missed Slot
```mermaid
sequenceDiagram
  actor User
  participant UI as React SPA
  participant API as Express API
  participant DB as MongoDB

  User->>UI: Click "Reschedule" on missed/pending TimeSlot
  UI-->>User: Show RescheduleModal (date, startTime, endTime)
  User->>UI: Pick tomorrow 14:00-15:30 & confirm
  UI->>API: PATCH /api/slots/:id/reschedule { date, startTime, endTime }
  API->>DB: Validate no overlap, update slot date/time & status="pending"
  DB-->>API: Updated TimeSlot
  API-->>UI: 200 OK { slot }
  UI-->>User: Slot moves out of today's missed list
```
