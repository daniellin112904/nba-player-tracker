# NBA Player Tracker - Backend

Express + Prisma REST API serving NBA player data, user authentication, and saved player favorites for the NBA Player Tracker app.

## Getting Started

### Prerequisites

- Node.js
- PostgreSQL

### Installation

1. Clone the repository
2. Install dependencies:

```
npm install
```

3. Create a `.env` file in the root with the following:

```
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/nba_tracker"
JWT_SECRET="your_secret_key"
PORT=5000
```

Replace YOUR_PASSWORD with your local PostgreSQL password. JWT_SECRET can be any string you choose, it is only used to sign tokens locally.

4. Run Prisma migrations to set up the database:

```
npx prisma migrate dev --name init
```

5. Seed the database with NBA player data:

```
node prisma/seed.js
```

### Running the Server

```
npm run dev
```

Server runs on http://localhost:5000

## API Routes

- POST /auth/register, POST /auth/login: account creation and JWT login
- GET /players: list all players, with optional ?search= filter
- GET /players/draft-pool: random pool of 20 players for the Draft Challenge
- GET /players/:id: single player
- GET/POST/PATCH/DELETE /saved: manage the logged in user's saved players and notes (JWT required)

## Required Environment Variables

- DATABASE_URL: PostgreSQL connection string
- JWT_SECRET: Secret key for JWT token signing
- PORT: Port to run the server on (default: 5000)