# NBA Player Tracker

Full stack web app for tracking and comparing NBA player stats, with a two player draft minigame. Built with React, Express, Prisma, and PostgreSQL.

Built for CSCI 39548 (Practical Web Development) at Hunter College.

## Screenshots

**Player comparison**

![Player comparison](screenshots/compare.png)

**Draft Challenge results**

![Draft Challenge results](screenshots/draft_result.png)

## Features

- **Player search and browse**: searchable table of all 408 players from the 2024-25 season, including advanced stats (PER, Win Shares, BPM, VORP)
- **Favorites with notes**: save players to a personal list and attach custom notes to each one
- **Player comparison**: pick any two players and view their stats side by side, with the better value highlighted per stat
- **Draft Challenge**: a two player minigame on one device. A random pool of 20 players is generated and a stat category is secretly selected (like Most Combined Points or Fewest Combined Minutes). Players alternate picks in a snake draft with stats hidden, so you draft from basketball knowledge alone. When both teams are full, the category is revealed and totals decide the winner
- **Authentication**: JWT based login and registration, with saved players scoped per user

## Tech Stack

**Frontend:** React, Vite, React Router, Axios, Chakra UI

**Backend:** Node.js, Express, Prisma ORM, PostgreSQL, bcryptjs, jsonwebtoken

## Project Structure

```
nba-player-tracker/
├── frontend/    React app (see frontend/README.md for setup)
└── backend/     Express + Prisma API (see backend/README.md for setup)
```

## Data Models

- **User**: username and hashed password
- **Player**: 2024-25 season stats for 408 NBA players, seeded from CSV
- **SavedPlayer**: join table linking a User to a Player, with optional notes

A User has many SavedPlayers, a Player has many SavedPlayers, and each SavedPlayer belongs to one User and one Player.

## Getting Started

You need Node.js and PostgreSQL installed.

1. Set up and start the backend first: [backend/README.md](backend/README.md)
2. Then set up and start the frontend: [frontend/README.md](frontend/README.md)
3. Open http://localhost:5173, create an account, and log in

## Data

Player statistics are from the 2024-25 NBA season, sourced from Basketball Reference and stored in `backend/prisma/nba_2025.csv`. The seed script loads them into PostgreSQL on setup.