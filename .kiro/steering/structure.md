# Project Structure

## Root Directory Organization

```
├── client/           # Frontend React application
├── server/           # Backend Express API
├── shared/           # Shared TypeScript schemas and types
├── attached_assets/  # Static assets and attachments
├── .kiro/           # Kiro IDE configuration and steering
└── node_modules/    # Dependencies (shared across client/server)
```

## Client Structure (`/client`)
- `index.html` - Main HTML entry point with font preloads
- `src/`
  - `App.tsx` - Main application component with routing
  - `main.tsx` - React application entry point
  - `index.css` - Global styles and Tailwind imports
  - `components/` - Reusable UI components (Radix UI based)
  - `pages/` - Route-specific page components
  - `hooks/` - Custom React hooks
  - `lib/` - Utility functions and configurations

## Server Structure (`/server`)
- `index.ts` - Express server entry point with middleware setup
- `routes.ts` - API route definitions and handlers
- `db.ts` - Database connection and configuration
- `storage.ts` - Database operations and business logic
- `vite.ts` - Development server integration

## Shared Structure (`/shared`)
- `schema.ts` - Drizzle database schemas and Zod validation schemas

## Key Conventions

### File Naming
- React components: PascalCase (e.g., `UserProfile.tsx`)
- Utilities and configs: camelCase (e.g., `queryClient.ts`)
- Pages: PascalCase matching route names
- Database files: lowercase with descriptive names

### Import Patterns
- Use path aliases: `@/` for client src, `@shared/` for shared code
- Shared schemas imported as `@shared/schema`
- Type-only imports when appropriate: `import type { User } from '@shared/schema'`

### API Routes
- RESTful conventions: `/api/resource` and `/api/resource/:id`
- Grouped by feature: users, forum-posts, forum-categories, etc.
- Consistent error handling and response formats

### Database Schema
- All tables use UUID primary keys with `gen_random_uuid()`
- Consistent naming: snake_case for columns, camelCase for TypeScript
- Foreign key relationships properly defined
- Timestamps: `createdAt`, `updatedAt` where applicable

### Component Organization
- UI components in `/components/ui/` (shadcn/ui pattern)
- Feature-specific components in `/components/`
- Pages contain minimal logic, delegate to hooks and services