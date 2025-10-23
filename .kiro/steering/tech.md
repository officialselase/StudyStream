# Technology Stack

## Architecture
Full-stack TypeScript application with separate client and server directories, sharing common schemas and types.

## Frontend
- **Framework**: React 18 with TypeScript
- **Routing**: React Router DOM v7
- **State Management**: TanStack Query (React Query) for server state
- **UI Components**: Radix UI primitives with custom styling
- **Styling**: Tailwind CSS with custom animations
- **Build Tool**: Vite with React plugin
- **Authentication**: Firebase Auth (anonymous and registered users)

## Backend
- **Runtime**: Node.js with Express.js
- **Database**: PostgreSQL with Drizzle ORM
- **Schema Validation**: Zod for runtime type checking
- **Session Management**: Express sessions with connect-pg-simple
- **WebSocket**: ws library for real-time features

## Database & ORM
- **Database**: PostgreSQL (Neon serverless)
- **ORM**: Drizzle ORM with Drizzle Kit for migrations
- **Schema**: Shared TypeScript schema definitions in `/shared`
- **Validation**: Drizzle-Zod integration for type-safe validation

## Development Tools
- **Package Manager**: npm
- **TypeScript**: Strict mode enabled
- **Linting**: Built-in TypeScript checking
- **Dev Server**: tsx for server development

## Common Commands

```bash
# Development
npm run dev          # Start development server (client + API)
npm run build        # Build for production
npm run start        # Start production server
npm run check        # TypeScript type checking

# Database
npm run db:push      # Push schema changes to database
```

## Path Aliases
- `@/*` → `./client/src/*` (frontend components/pages)
- `@shared/*` → `./shared/*` (shared schemas/types)
- `@assets/*` → `./attached_assets/*` (static assets)

## Environment Requirements
- Node.js with ESM support
- PostgreSQL database (DATABASE_URL required)
- Firebase project configuration