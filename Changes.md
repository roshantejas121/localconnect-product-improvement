# LocalConnect Product Improvement

## Product investigation

LocalConnect is intended for residents who want a simple way to share neighborhood information, report local problems, and coordinate community activities. The original application included a neighborhood feed and issue reporting, both of which directly supported that purpose. It also exposed task assignment and a contributor leaderboard. Task assignment asked residents to create work items and assign them to named people, which is a workplace productivity pattern rather than a lightweight communication tool. The leaderboard was hard-coded, had no supporting data model or API, and encouraged competitive scoring instead of useful community participation. The dashboard’s activity score also weighted completed tasks heavily, reinforcing the same mismatch.

## Product decisions

| Existing area | Decision | Reasoning |
| --- | --- | --- |
| Neighborhood feed | Retained | It gives residents a direct channel for announcements and local updates. |
| Issue reporting | Retained | It helps residents surface infrastructure and maintenance problems. |
| Task assignment | Removed | Assigning work to named residents adds unnecessary workplace-style process and complexity. |
| Contributor leaderboard | Removed | Competitive ranking does not clearly improve neighborhood communication, and the original view was not backed by persistent data. |
| Community activity dashboard | Simplified | Metrics now describe posts, reported issues, events, and recommendations rather than task completion or an artificial activity score. |

## New community features

### Community Events

Residents can publish an event with a title, description, date and time, location, and organizer. The event list is ordered chronologically so upcoming clean-ups, meetings, and gatherings are easy to discover. The feature is implemented through the `Event` Prisma model, `/events` API routes, `Events.jsx`, and `EventCard.jsx`.

### Local Recommendations

Residents can share a trusted business or service with its category, description, and address. This supports practical neighborhood knowledge and gives recommendations enough context to be useful. The feature is implemented through the `Recommendation` Prisma model, `/recommendations` API routes, `Recommendations.jsx`, and `RecommendationCard.jsx`.

## Implementation notes

The React navigation and routes now expose Overview, Feed, Issues, Events, and Recommendations. The Express server mounts the same community-oriented resources and no longer registers task endpoints. The Prisma schema and seed data were updated to remove `Task` and add `Event` and `Recommendation`. The frontend API base URL can be configured with `VITE_API_URL`, while retaining the local API default for development. Lightweight client and server validation prevents incomplete events and recommendations from being saved.

## Validation

The frontend production build completed successfully with `npm run build`. The changed backend entry point, controllers, and seed script passed Node syntax checks. A live database migration requires a PostgreSQL `DATABASE_URL`, which is intentionally not committed to the repository.

## Deployment links

| Service | Link | Status |
| --- | --- | --- |
| Frontend | Deployment-ready via `client/vercel.json`; no Vercel/Netlify account deployment was available in this session | The production build is ready. |
| Backend | Deployment-ready via `render.yaml`; requires a hosted PostgreSQL `DATABASE_URL` | The API is ready and requires a hosted PostgreSQL connection string. |

## Repository submission

The public repository is [localconnect-product-improvement](https://github.com/roshantejas121/localconnect-product-improvement). The pull request is [Improve LocalConnect community features](https://github.com/roshantejas121/localconnect-product-improvement/pull/1). The captioned three-minute demo video is available on [Google Drive](https://drive.google.com/file/d/1V4LR_dkXJjOJqFJaH-OJ2dkQ7UkZb24s/view?usp=sharing) with anyone-with-the-link access.
