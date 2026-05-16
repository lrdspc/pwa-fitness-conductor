# Project Overview

This is a Progressive Web App (PWA) designed for Personal Trainers to manage their students and workouts. The application uses a "brutalist" design aesthetic emphasizing high contrast and functionality.

**Core Technologies:**
- **Frontend Framework:** Next.js (App Router) with React
- **Language:** TypeScript
- **Styling:** Vanilla CSS (CSS Modules)
- **Backend/BaaS:** Supabase (Auth, PostgreSQL Database, Storage)
- **PWA Capabilities:** `@ducanh2912/next-pwa` (Offline support, manifest, service workers)
- **Testing:** Vitest with React Testing Library
- **Tooling:** ESLint, TypeScript Compiler

## Building and Running

The project relies on standard `npm` scripts defined in `package.json`:

- **Development Server:**
  ```bash
  npm run dev
  ```
  Starts the Next.js application in development mode with Turbopack enabled via config.

- **Production Build:**
  ```bash
  npm run build
  ```
  Creates an optimized production build of the application.

- **Start Production Server:**
  ```bash
  npm start
  ```
  Runs the built application.

- **Testing:**
  ```bash
  npm test
  ```
  Executes the Vitest test suite (`vitest run`). Tests are configured using `jsdom` and look for an `.env.local` file for environment variables.

- **Linting:**
  ```bash
  npm run lint
  ```
  Runs ESLint to check for code style issues and potential bugs.

## Development Conventions

- **Next.js Breaking Changes:** According to `AGENTS.md`, this codebase uses a version of Next.js that may differ significantly from standard training data. Always refer to local documentation (`node_modules/next/dist/docs/`) if unsure about APIs or conventions.
- **Project Governance (Conductor):** Project tracking, architecture guidelines, and plans are meticulously documented in the `conductor/` directory.
  - **Product Guidelines:** See `conductor/product-guidelines.md` for UX/UI rules (Brutalist style, large touch targets, offline-first approach).
  - **Code Style Guides:** The project enforces strict styling rules based on Google Style Guides. See `conductor/code_styleguides/` for specific rules:
    - **TypeScript (`typescript.md`):** Use explicit semicolons, avoid `default export` (prefer named exports), do not use `any`, use `const` over `let` where possible.
    - **JavaScript (`javascript.md`):** 2-space indentation, K&R brackets.
    - **HTML/CSS (`html-css.md`):** Semantic HTML, avoid IDs for styling, prefer generic/meaningful class names.
- **State Management & Fetching:** React Server Actions and Supabase SSR are used for server-side logic and data fetching, along with standard React hooks (`useState`, `useEffect`) on the client.
- **PWA Context:** Ensure components degrade gracefully or queue mutations when the application is offline, as offline usage during intensive physical activity is a core product requirement.