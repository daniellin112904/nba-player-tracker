# NBA Tracker - Backend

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

## Required Environment Variables

- DATABASE_URL — PostgreSQL connection string
- JWT_SECRET — Secret key for JWT token signing
- PORT — Port to run the server on (default: 5000)
