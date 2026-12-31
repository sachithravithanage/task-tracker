# API Contract — Dynamic Timetable & Activity Tracker

Base URL: `/api` (dev proxy via Vite to `http://localhost:3001`)  
Content-Type: `application/json`

---

## 1. Time Slots

### `GET /api/slots`
Fetch time slots for a specific date (defaults to today if `date` is omitted).
- **Query Params:** `?date=2027-01-01`
- **Response `200 OK`:**
```json
{
  "date": "2027-01-01",
  "slots": [
    {
      "id": "slot-1",
      "title": "FSO Part 1: Intro to React",
      "category": "FullStack",
      "date": "2027-01-01",
      "startTime": "08:30",
      "endTime": "10:00",
      "status": "done",
      "completedAt": "2027-01-01T10:02:00.000Z",
      "rescheduledFrom": null,
      "logs": [
        {
          "id": "log-1",
          "course": "FullStack",
          "topics": ["JSX", "Props", "useState"],
          "notes": "Completed sections 1a and 1b"
        }
      ]
    }
  ]
}
```

### `POST /api/slots`
Create a new daily time slot.
- **Request Body:**
```json
{
  "title": "AI/ML: Linear Regression",
  "category": "AI/ML",
  "date": "2027-01-01",
  "startTime": "10:30",
  "endTime": "12:00"
}
```
- **Response `201 Created`:** Returns created `TimeSlot` object.
- **Errors:** `400 Bad Request` if required fields are missing or `endTime <= startTime`.

### `PATCH /api/slots/:id/complete`
One-click toggle to mark a slot `done` or revert to `pending`.
- **Request Body:**
```json
{
  "status": "done"
}
```
- **Response `200 OK`:**
```json
{
  "slot": { "id": "slot-2", "status": "done", "completedAt": "2027-01-01T12:01:00.000Z" },
  "streak": { "currentStreak": 1, "longestStreak": 1, "todayCompleted": 2, "todayTotal": 4 }
}
```
- **Errors:** `404 Not Found` if `id` does not exist.

### `PATCH /api/slots/:id/reschedule`
Move a missed or pending slot to a new date/time.
- **Request Body:**
```json
{
  "date": "2027-01-02",
  "startTime": "14:00",
  "endTime": "15:30"
}
```
- **Response `200 OK`:** Returns updated `TimeSlot` with `rescheduledFrom` populated.
- **Errors:** `400 Bad Request` (invalid date/time), `404 Not Found`.

---

## 2. Topic Logs

### `POST /api/slots/:id/logs`
Log exact concepts/topics completed inside a slot.
- **Request Body:**
```json
{
  "course": "DevOps",
  "topics": ["Dockerfiles", "Multi-stage builds"],
  "notes": "Practiced building slim Node images"
}
```
- **Response `201 Created`:** Returns created `TopicLog` object.

---

## 3. Streak & Stats

### `GET /api/stats/streak`
Retrieve current streak and today's completion summary.
- **Response `200 OK`:**
```json
{
  "currentStreak": 5,
  "longestStreak": 12,
  "todayCompleted": 3,
  "todayTotal": 4,
  "completionRate": 75
}
```
