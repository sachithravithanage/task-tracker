# MVP Wireframe, Component Tree & Jan 1 Seed Schedule

## 1. 1-Screen MVP Layout

```text
+-------------------------------------------------------------------+
|  Task Tracker                    [ 🔥 Streak: 1 day ]  [ 2/4 Done ]|
|  Thu, Jan 1, 2027                               [ + Add Slot ]    |
+-------------------------------------------------------------------+
|  08:30 - 10:00  | [FullStack] FSO Part 1: Intro to React          |
|                 | Topics: JSX, Props, useState                    |
|                 | [✓ Done]  [ + Log Topic ]                       |
+-------------------------------------------------------------------+
|  10:30 - 12:00  | [AI/ML] Supervised Learning & Gradient Descent  |
|                 | Topics: (none logged yet)                       |
|                 | [ Mark Done ]  [ + Log Topic ]  [ Reschedule ]  |
+-------------------------------------------------------------------+
|  14:00 - 15:30  | [DevOps] Linux & Container Basics               |
|                 | Topics: (none logged yet)                       |
|                 | [ Mark Done ]  [ + Log Topic ]  [ Reschedule ]  |
+-------------------------------------------------------------------+
|  16:00 - 17:00  | [FullStack] FSO Exercises                       |
|                 | Topics: (none logged yet)                       |
|                 | [ Mark Done ]  [ + Log Topic ]  [ Reschedule ]  |
+-------------------------------------------------------------------+
```

---

## 2. React Component Hierarchy (Part 1 & 2)

- `App` (holds `slots`, `selectedDate`, `activeModal`)
  - `DailyHeader` (displays date, completion progress bar, "+ Add Slot" button)
  - `StreakBadge` (displays `currentStreak` and `todayCompleted / todayTotal`)
  - `SlotList` (renders list of `SlotCard`)
    - `SlotCard` (time range, category pill, title, logged topic tags, one-click `Mark Done` button, `Log Topic` button, `Reschedule` button)
  - `TopicLogModal` (controlled form: course tag, comma-separated topics, notes)
  - `RescheduleModal` (controlled form: new date, start time, end time)

---

## 3. Initial Jan 1, 2027 Seed Data (Ready for Part 1)

Use this starter array in `frontend/src/data/initialSlots.js` on Jan 1:

```js
export const initialSlots = [
  {
    id: 'slot-1',
    title: 'FSO Part 1: Intro to React',
    category: 'FullStack',
    date: '2027-01-01',
    startTime: '08:30',
    endTime: '10:00',
    status: 'pending',
    logs: [],
  },
  {
    id: 'slot-2',
    title: 'AI/ML: Gradient Descent & Cost Functions',
    category: 'AI/ML',
    date: '2027-01-01',
    startTime: '10:30',
    endTime: '12:00',
    status: 'pending',
    logs: [],
  },
  {
    id: 'slot-3',
    title: 'DevOps: Linux Processes & Networking',
    category: 'DevOps',
    date: '2027-01-01',
    startTime: '14:00',
    endTime: '15:30',
    status: 'pending',
    logs: [],
  },
  {
    id: 'slot-4',
    title: 'FSO Part 1 Exercises (fso-exercises)',
    category: 'FullStack',
    date: '2027-01-01',
    startTime: '16:00',
    endTime: '17:00',
    status: 'pending',
    logs: [],
  },
];
```
