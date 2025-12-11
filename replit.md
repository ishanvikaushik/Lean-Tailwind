# Lean In MIT Manipal Website

## Overview

This is a static website for Lean In MIT Manipal, a student organization focused on empowering women through peer support, mentorship, and skill-building circles. The site is inspired by leanin.org's design aesthetic with a clean, modern, and mission-driven visual approach.

The application follows a full-stack architecture with a React frontend and Express backend, though it primarily functions as a static site with JSON-based data storage for team members and events.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **UI Components**: shadcn/ui component library (Radix UI primitives)
- **State Management**: TanStack React Query for server state
- **Build Tool**: Vite with hot module replacement

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Pattern**: RESTful JSON APIs at `/api/*` endpoints
- **Data Layer**: In-memory storage with seed data (MemStorage class)
- **Database Schema**: Drizzle ORM with PostgreSQL schema definitions (prepared for database migration)

### Project Structure
```
├── client/           # React frontend
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── pages/        # Route pages (Home, About, Events, Team, Contact)
│   │   ├── hooks/        # Custom React hooks
│   │   └── lib/          # Utilities and query client
├── server/           # Express backend
│   ├── index.ts      # Server entry point
│   ├── routes.ts     # API route definitions
│   ├── storage.ts    # Data storage layer
│   └── vite.ts       # Vite dev server integration
├── shared/           # Shared types and schemas
│   └── schema.ts     # Drizzle schema and Zod validation
```

### Design System
- Primary color: Pink/Red (#E61E4D) - Lean In signature color
- Typography: Inter (body) and Poppins (headings) via Google Fonts
- Component patterns follow the design_guidelines.md specifications

### Key API Endpoints
- `GET /api/team` - Fetch all team members
- `GET /api/team/:id` - Fetch single team member
- `GET /api/events` - Fetch all events
- `GET /api/events/:id` - Fetch single event

## External Dependencies

### Database
- **Drizzle ORM**: Schema definition and query building
- **PostgreSQL**: Target database (schema ready, currently using in-memory storage)
- **drizzle-kit**: Database migration tooling

### UI Libraries
- **Radix UI**: Accessible primitive components (dialog, accordion, tabs, etc.)
- **Lucide React**: Icon library
- **class-variance-authority**: Component variant styling
- **embla-carousel-react**: Carousel component

### Development Tools
- **Vite**: Frontend build and dev server
- **tsx**: TypeScript execution for server
- **esbuild**: Production server bundling

### Fonts (CDN)
- Inter (sans-serif)
- Poppins (display headings)