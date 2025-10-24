# Project Structure

## Root Directory Organization

```
├── client/           # Frontend React application
├── authentication/   # Django authentication app
├── forums/           # Django forums app
├── backend/          # Django project settings
├── shared/           # Shared TypeScript types for frontend
├── attached_assets/  # Static assets and attachments
├── .kiro/           # Kiro IDE configuration and steering
└── node_modules/    # Frontend dependencies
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

## Django Backend Structure
- `authentication/` - Django app for user authentication and management
- `forums/` - Django app for forum functionality
- `backend/` - Django project settings and configuration
- `manage.py` - Django management script

## Shared Structure (`/shared`)
- `schema.ts` - TypeScript types and Zod validation schemas for frontend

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
- Django REST Framework conventions: `/api/resource/` and `/api/resource/:id/`
- Grouped by Django apps: authentication, forums, etc.
- Consistent error handling and response formats

### Database Schema
- Django models with auto-incrementing primary keys
- Consistent naming: snake_case for database fields
- Foreign key relationships properly defined with Django ORM
- Timestamps: `created_at`, `updated_at` where applicable

### Component Organization
- UI components in `/components/ui/` (shadcn/ui pattern)
- Feature-specific components in `/components/`
- Pages contain minimal logic, delegate to hooks and services