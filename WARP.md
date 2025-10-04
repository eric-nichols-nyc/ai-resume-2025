# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Development Commands

### Core Development
- **Start development server**: `pnpm dev` (runs Next.js with Turbopack for faster builds)
- **Build for production**: `pnpm build` (creates optimized production build with Turbopack)
- **Start production server**: `pnpm start`
- **Lint code**: `pnpm lint`

### Database Commands (Prisma)
- **Generate Prisma client**: `npx prisma generate`
- **Run database migrations**: `npx prisma migrate dev`
- **View database in browser**: `npx prisma studio`
- **Reset database**: `npx prisma migrate reset`
- **Deploy migrations**: `npx prisma migrate deploy`
- **Push schema to Supabase**: `npx prisma db push`

### Package Management
- **Install dependencies**: `pnpm install`
- **Add dependency**: `pnpm add <package>`
- **Add dev dependency**: `pnpm add -D <package>`

### UI Components (shadcn/ui)
- **Add new component**: `npx shadcn@latest add <component-name>`
- **Browse available components**: Visit https://ui.shadcn.com/docs/components

### Development URLs
- Local development: http://localhost:3000

## Project Architecture

### Technology Stack
- **Framework**: Next.js 15.5.4 with App Router
- **Runtime**: React 19.1.0
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4 with PostCSS
- **UI Components**: shadcn/ui with Radix UI primitives
- **State Management**: Zustand with persistence and devtools
- **Database**: Supabase (PostgreSQL) with Prisma ORM
- **Build Tool**: Turbopack (Next.js's fast bundler)
- **Fonts**: Geist Sans and Geist Mono (Vercel's font family)

### Project Structure
- **app/**: Next.js App Router directory structure
  - `layout.tsx`: Root layout with font configuration and metadata
  - `page.tsx`: Landing page component
  - `globals.css`: Global styles, Tailwind imports, and CSS variables for shadcn/ui
  - `stores/`: Zustand stores for state management
  - `contexts/`: React context providers (AuthProvider)
  - `(dashboard)/`: Route group for dashboard pages
    - `home/page.tsx`: Main dashboard page (accessible via /home)
- **components/**: React components
  - `ui/`: shadcn/ui component library
  - `auth/`: Authentication components (AuthDialog, LoginForm, SignupForm)
- **actions/**: Server actions
  - `auth/`: Authentication actions (login.ts, signup.ts)
- **lib/**: Utility functions and configurations
  - `utils.ts`: Tailwind class name utilities (cn function)
- **utils/supabase/**: Supabase client configurations
  - `client.ts`: Client-side Supabase client
  - `server.ts`: Server-side Supabase client with cookie handling
  - `types.ts`: TypeScript definitions for database schema
- **prisma/**: Database schema and migrations
  - `schema.prisma`: Database models and configuration
- **public/**: Static assets (SVG icons, favicons)
- **Configuration files**: 
  - TypeScript configured with path mapping (`@/*` → `./`)
  - ESLint with Next.js TypeScript rules
  - PostCSS for Tailwind processing
  - `components.json`: shadcn/ui configuration
  - `middleware.ts`: Authentication and route protection

### Key Features
- Uses App Router architecture (not Pages Router)
- Turbopack integration for faster development and builds
- Font optimization with `next/font`
- Dark mode support via Tailwind CSS classes and shadcn/ui theming
- Responsive design patterns with mobile-first approach
- Path aliasing configured for clean imports
- Type-safe database operations with Prisma and Supabase
- Authentication and real-time capabilities via Supabase
- Persistent client-side state management with Zustand
- Accessible UI components with Radix UI primitives
- Resume data modeling: User → Resume → (Experience, Education, Skills, Projects)

### Development Notes
- The project is set up as a modern Next.js application with the latest features
- Uses React 19 and Next.js 15+ with experimental features enabled
- Turbopack is enabled for both dev and build for improved performance
- TypeScript configuration includes strict mode and Next.js plugin integration
- ESLint is configured with Next.js core web vitals and TypeScript rules
- shadcn/ui is configured with the "New York" style and neutral base colors
- Zustand store includes DevTools integration and localStorage persistence
- Database schema supports multiple resumes per user with comprehensive resume sections
- Supabase provides authentication, real-time subscriptions, and PostgreSQL database
- All UI components follow accessibility best practices via Radix UI
- Middleware handles Supabase authentication and session management

## AI Assistant Rules

### Code Generation
- Only generate the EXACT code requested
- Don't add extra features, components, or functionality unless specifically asked
- Don't create comprehensive solutions when a simple fix is needed
- Ask for clarification instead of assuming requirements

### Response Style
- Be concise and direct
- Don't explain obvious things
- Don't add "helpful" suggestions unless asked
- Focus on the specific request only

### Debugging
- Only add debugging code when explicitly requested
- Don't create elaborate error handling unless specified
- Keep solutions minimal and targeted

### Assistant Constraints
- NEVER generate more than what's explicitly requested
- NEVER add "helpful" extra features
- NEVER create comprehensive solutions for simple requests
- Ask "Do you want me to add [X]?" instead of assuming
