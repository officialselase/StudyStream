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
- **Framework**: Django with Django REST Framework
- **Database**: SQLite (development) / PostgreSQL (production)
- **ORM**: Django ORM with model-based schema
- **Authentication**: Django's built-in authentication system
- **Session Management**: Django sessions

## Database & ORM
- **Database**: SQLite (development) / PostgreSQL (production)
- **ORM**: Django ORM with model-based schema
- **Migrations**: Django migrations system
- **Validation**: Django model validation and DRF serializers

## Development Tools
- **Package Manager**: npm
- **TypeScript**: Strict mode enabled
- **Linting**: Built-in TypeScript checking
- **Dev Server**: tsx for server development

## Common Commands

```bash
# Frontend Development
npm run dev          # Start Vite development server
npm run build        # Build React app for production
npm run preview      # Preview production build
npm run check        # TypeScript type checking

# Backend Development
python manage.py runserver    # Start Django development server
python manage.py migrate      # Apply database migrations
python manage.py makemigrations  # Create new migrations
```

## Path Aliases
- `@/*` → `./client/src/*` (frontend components/pages)
- `@shared/*` → `./shared/*` (shared schemas/types)
- `@assets/*` → `./attached_assets/*` (static assets)

## Environment Requirements
- Node.js with ESM support
- PostgreSQL database (DATABASE_URL required)
- Firebase project configuration