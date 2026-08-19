# LocalConnect Community Platform

LocalConnect is a lightweight neighborhood platform for sharing updates, reporting local issues, discovering community events, and recommending trusted services nearby. The product is intentionally focused on practical resident-to-resident communication rather than workplace-style productivity tracking.

## Current features

| Feature | Purpose |
| --- | --- |
| Neighborhood Feed | Share announcements and updates with nearby residents. |
| Issue Reporting | Report local problems and follow their resolution status. |
| Community Events | Publish and discover clean-ups, meetings, and neighborhood activities. |
| Local Recommendations | Share trusted businesses, services, and resources with useful context. |
| Community Overview | See participation counts for posts, issues, events, and recommendations. |

Task assignment and contributor leaderboards were removed because they added workplace-style assignment and competition without helping residents communicate more simply.

## Getting started

The backend requires Node.js 18 or later, npm, and a PostgreSQL database.

```bash
npm install
```

Create a `.env` file in the `server` directory:

```bash
DATABASE_URL="postgresql://user:password@localhost:5432/localconnect"
PORT=5000
```

Generate the Prisma client and apply the schema:

```bash
npm run prisma:generate
npx prisma migrate dev --name community-features
npm run seed
```

Start the API:

```bash
npm start
```

The API listens on `http://localhost:5000` by default. Available resources are `/posts`, `/issues`, `/events`, `/recommendations`, and `/metrics`.
