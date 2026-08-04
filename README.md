# NeevOne - Real Estate Platform

NeevOne is an Indian real estate marketplace where users can buy, sell, and rent properties, apply for home loans, and book home services.

## Architecture
This project is a monorepo built using NPM workspaces.
- **apps/api**: Node.js + Express backend providing REST APIs.
- **apps/web**: Next.js frontend application.
- **apps/admin**: Next.js admin panel.
- **apps/mobile**: Flutter mobile application.
- **packages/database**: Prisma models and PostgreSQL setup.

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- Docker & Docker Compose
- Flutter SDK (for mobile development)

### Quick Start
1. Clone the repository.
2. Set up environment variables by copying `.env.example` to `.env` in `packages/database` and `apps/api`.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the database using Docker:
   ```bash
   docker-compose up db -d
   ```
5. Apply database migrations:
   ```bash
   npm run db:push --workspace=packages/database
   ```
6. Start the development servers:
   - For web: `npm run dev --workspace=apps/web`
   - For api: `npm run dev --workspace=apps/api`
   - For admin: `npm run dev --workspace=apps/admin`

## Docker
To run the full stack (API, Web, Admin, and Database) using Docker Compose:
```bash
docker-compose up --build
```
