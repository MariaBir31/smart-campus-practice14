# Smart Campus Room Availability Checker

Single-screen React + TypeScript (Vite) app. A student picks a fictional campus room, a reference
"current time", a start and an end time, and gets one decision: **Available** or **Unavailable**
with a reason. Existing bookings are never modified. All rooms and bookings in `src/data.ts` are fictional.

Live demo: https://mariabir31.github.io/smart-campus-practice14/

## Booking rules (acceptance criteria)

- AC1 Start time is in the future.
- AC2 Duration is > 0 and ≤ 120 minutes.
- AC3 Overlapping bookings are unavailable (touching end points are allowed).
- AC4 A blocked room is unavailable.
- AC5 The result is clear; bookings remain unchanged.
- AC6 Invalid inputs show understandable feedback.

## Setup

Requires Node.js 18+ and npm.

```
npm ci          # install exact versions from package-lock.json
npm run dev     # start on http://localhost:5173
```

## Tests and checks

```
npm test            # Vitest unit tests (vitest run)
npm run lint        # ESLint
npm run typecheck   # TypeScript
npm run build       # production build into dist/
```

The same checks run in GitHub Actions on every pull request (`.github/workflows/ci.yml`).

## Project structure

| Path | Role |
|---|---|
| `src/lib/availability.ts` | Pure rule engine `checkAvailability` (AC1–AC5) |
| `src/lib/time.ts` | Time-label parsing and reference-time checks |
| `src/lib/explain.ts`, `src/lib/llmAdapter.ts` | Optional "Explain availability" panel (mock adapter, no network) |
| `src/components/` | UI: RoomSelector, TimeField, ResultBanner, BookingList, Timeline, ExplainPanel |
| `src/data.ts` | Read-only fictional fixtures (5 rooms, 8 bookings) |
| `AGENTS.md` | Rules for AI coding agents |

## Team workflow

1. Open an issue with current/expected behaviour and acceptance criteria.
2. Create a branch `fix/<topic>` or `feat/<topic>`; never push directly to `main`.
3. Commit with a message that references the issue (e.g. `Fixes #1`).
4. Open a pull request, link the issue, attach test evidence and request a review.
5. Merge only after CI passes and a human reviewer approves.

## Security

No credentials are needed. `.env` files are ignored by Git and must never be committed.
