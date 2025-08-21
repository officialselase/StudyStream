# Ghana Cancer Lifeline Web Application

## Overview

Ghana Cancer Lifeline is a compassionate online community and resource hub designed to support cancer patients, survivors, and caregivers in Ghana. The application provides specialized support forums, comprehensive medical information, and AI-powered assistance available 24/7. Built as a full-stack web application with a modern React frontend and Express.js backend, it emphasizes accessibility, trust, and community support for those affected by cancer.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client-side application is built using **React with TypeScript** and follows a component-based architecture. Key architectural decisions include:

- **UI Framework**: Utilizes shadcn/ui components built on Radix UI primitives for accessibility and consistency
- **Styling**: Tailwind CSS with custom CSS variables for theming and responsive design
- **State Management**: TanStack React Query for server state management and data fetching
- **Routing**: Wouter library for lightweight client-side routing
- **Build System**: Vite for fast development and optimized production builds
- **Typography**: Inter font family for modern, readable interface

### Backend Architecture  
The server-side is implemented using **Express.js with TypeScript** in an ESM module setup:

- **API Design**: RESTful API structure with organized route handlers
- **Database Access**: Drizzle ORM with PostgreSQL for type-safe database operations
- **Storage Pattern**: Abstracted storage interface allowing for different implementations (currently in-memory for development)
- **Session Management**: connect-pg-simple for PostgreSQL-backed session storage
- **Development Setup**: Custom Vite integration for full-stack development experience

### Data Storage Solutions
The application uses **PostgreSQL** as the primary database with the following schema design:

- **User Management**: Users table with anonymous user support and display names
- **Forum System**: Hierarchical structure with categories, posts, replies, and likes
- **Relational Integrity**: Foreign key constraints ensuring data consistency
- **UUID Primary Keys**: Using PostgreSQL's gen_random_uuid() for secure identifiers
- **Timestamps**: Automatic creation and update tracking for all entities

### Authentication and Authorization
Firebase Authentication is integrated for user management:

- **Anonymous Authentication**: Default anonymous sign-in for privacy-focused users
- **State Management**: Firebase auth state listeners with automatic anonymous fallback
- **User Privacy**: Support for anonymous participation in forums and discussions
- **Session Integration**: Firebase auth tokens can be used alongside Express sessions

### External Dependencies
The application integrates several third-party services and libraries:

- **Firebase**: Authentication services and potentially Firestore for real-time features
- **Neon Database**: Serverless PostgreSQL hosting for scalable data storage
- **Radix UI**: Accessible component primitives for the design system
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development
- **TanStack React Query**: Powerful data synchronization for React applications
- **Drizzle ORM**: Lightweight TypeScript ORM with excellent type safety
- **Wouter**: Minimalist routing library for single-page applications

The architecture prioritizes user privacy, medical information accuracy disclaimers, and community safety while maintaining a compassionate and supportive user experience throughout the application.