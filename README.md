# Kata Monorepo

A modern full-stack application built with Turborepo, featuring a NestJS backend and Expo mobile app with shared tRPC APIs.

## 🚀 Tech Stack

### Build System

- **Turborepo** 2.5 - High-performance build system for TypeScript/JavaScript monorepos
- **pnpm** 9.0 - Fast, disk space efficient package manager

### Applications

#### Backend (`apps/backend`)

- **NestJS** 11 - Progressive Node.js framework
- **tRPC** - End-to-end typesafe APIs
- **TypeScript** 5.9 - Strict mode with decorators support
- **Jest** - Testing framework with ts-jest

#### Mobile (`apps/mobile`)

- **Expo** 54 - React Native development platform
- **React** 19.1 + **React Native** 0.81
- **Expo Router** 6 - File-based routing
- **React Query** + **tRPC** - Type-safe data fetching
- **TypeScript** 5.9 - Strict mode

### Shared Packages

#### `packages/trpc`

- Shared tRPC router definitions
- Type-safe client and server setup
- Centralized API logic

#### `packages/eslint-config`

- **Base Config** - Core ESLint rules with import ordering
- **Node Config** - NestJS/Node.js optimized rules
- **Expo Config** - React Native/Expo best practices
- ESLint 9 (flat config) with TypeScript support
- Automatic import sorting and organization

#### `packages/typescript-config`

- **base.json** - Shared TypeScript configuration
- **node.json** - Node.js/NestJS configuration
- **expo.json** - React Native/Expo configuration

#### `packages/prettier-config`

- Consistent code formatting across the monorepo
- 100 character line width
- Single quotes, trailing commas, LF line endings

## 📁 Project Structure

```
kata/
├── apps/
│   ├── backend/              # NestJS API server
│   │   ├── src/
│   │   │   ├── app.module.ts
│   │   │   ├── main.ts
│   │   │   └── todos/        # Example tRPC router
│   │   ├── test/             # E2E tests
│   │   ├── .env              # Environment variables
│   │   └── package.json
│   │
│   └── mobile/               # Expo mobile app
│       ├── app/              # File-based routing
│       │   ├── _layout.tsx   # Root layout
│       │   ├── index.tsx     # Home screen
│       │   └── CreateTodo.tsx
│       ├── .env              # Environment variables
│       └── package.json
│
├── packages/
│   ├── env/                  # Environment validation
│   │   ├── src/
│   │   │   ├── backend.ts    # Backend env schema
│   │   │   ├── mobile.ts     # Mobile env schema
│   │   │   └── index.ts      # Exports
│   │   └── package.json
│   │
│   ├── eslint-config/        # Shared ESLint configs
│   │   ├── base.js           # Base + import ordering
│   │   ├── node.js           # NestJS/Node.js
│   │   ├── expo.js           # React Native/Expo
│   │   └── react-internal.js # React apps
│   │
│   ├── typescript-config/    # Shared TypeScript configs
│   │   ├── base.json         # Common settings
│   │   ├── node.json         # Node.js/NestJS
│   │   └── expo.json         # React Native/Expo
│   │
│   ├── prettier-config/      # Shared Prettier config
│   │   └── index.json
│   │
│   └── trpc/                 # Shared tRPC setup
│       ├── src/
│       │   ├── client/       # tRPC client
│       │   └── server/       # tRPC server
│       └── package.json
│
├── .editorconfig             # Editor configuration
├── .prettierrc               # Prettier config reference
├── .prettierignore           # Prettier ignore patterns
├── turbo.json                # Turborepo pipeline config
└── package.json              # Root workspace config
```

## 🛠️ Getting Started

### Prerequisites

- **Node.js** >= 18
- **pnpm** >= 9.0.0

### Installation

```bash
# Install dependencies
pnpm install

# Build all packages
pnpm build
```

### Environment Setup

Create `.env` files from examples:

```bash
# Backend
cp apps/backend/.env.example apps/backend/.env

# Mobile
cp apps/mobile/.env.example apps/mobile/.env
```

**Backend Environment Variables:**

```env
PORT=8080
NODE_ENV=development
```

**Mobile Environment Variables:**

```env
EXPO_PUBLIC_TRPC_URL=http://localhost:8080/trpc
```

## 📜 Available Scripts

### Root Level

```bash
# Development
pnpm dev              # Start all apps in dev mode

# Build
pnpm build            # Build all apps and packages

# Code Quality
pnpm lint             # Lint all packages
pnpm format           # Format code with Prettier
pnpm typecheck        # Type check all packages

# Testing
pnpm test             # Run all tests
pnpm test:e2e         # Run E2E tests

# Documentation
pnpm docs:generate    # Generate API documentation
pnpm docs:serve       # Generate and serve documentation at http://localhost:8081

# Cleanup
pnpm clean            # Clean all build outputs and node_modules
```

### Backend (`apps/backend`)

```bash
cd apps/backend

pnpm dev              # Start in watch mode
pnpm build            # Build for production
pnpm start:prod       # Run production build
pnpm lint             # Lint and auto-fix
pnpm format           # Format code
pnpm typecheck        # Type check
pnpm test             # Run unit tests
pnpm test:e2e         # Run E2E tests
pnpm test:cov         # Run tests with coverage
```

### Mobile (`apps/mobile`)

```bash
cd apps/mobile

pnpm dev              # Start Expo dev server
pnpm android          # Run on Android
pnpm ios              # Run on iOS
pnpm web              # Run on web
pnpm lint             # Lint code
pnpm format           # Format code
pnpm typecheck        # Type check
```

## 🎨 Code Quality Tools

### ESLint

Professional ESLint configuration with:

- ✅ **Import Ordering** - Automatic sorting of imports (builtin → external → internal → relative)
- ✅ **TypeScript Rules** - Type-aware linting
- ✅ **React Native Rules** - Platform-specific best practices
- ✅ **NestJS Rules** - Decorator and DI pattern support

Import order example:

```typescript
// 1. React (if applicable)
import React from 'react';
import { View } from 'react-native';

// 2. External packages
import { QueryClient } from '@tanstack/react-query';

// 3. Internal packages
import { trpc } from '@kata/trpc/client';

// 4. Relative imports
import { TodoList } from './TodoList';

// 5. Types
import type { Todo } from '../types';
```

### Prettier

Consistent formatting with:

- 100 character line width
- Single quotes for strings
- Trailing commas everywhere
- 2 space indentation
- LF line endings

### TypeScript

Strict type checking with:

- `strict: true` mode
- No implicit any
- Strict null checks
- Unused variable detection

### EditorConfig

Ensures consistent coding styles across different editors and IDEs:

- UTF-8 encoding
- LF line endings
- 2 space indentation
- Trim trailing whitespace

## 🔧 Development Workflow

1. **Start the backend:**

   ```bash
   cd apps/backend
   pnpm dev
   # Server runs on http://localhost:8080
   ```

2. **Start the mobile app:**

   ```bash
   cd apps/mobile
   pnpm dev
   # Choose platform: iOS, Android, or Web
   ```

3. **Type safety:**
   - Changes to tRPC routers are immediately reflected in the client
   - Full end-to-end type safety from backend to mobile

4. **Code quality:**
   ```bash
   # Run before committing
   pnpm lint       # Fix linting issues
   pnpm format     # Format all files
   pnpm typecheck  # Check types
   pnpm test       # Run tests
   ```

## 🏗️ Architecture

### tRPC Integration

```typescript
// Backend (apps/backend/src/todos/todo.router.ts)
export const todoRouter = router({
  list: publicProcedure.query(() => {
    return todosService.findAll();
  }),
  create: publicProcedure.input(createTodoSchema).mutation(({ input }) => {
    return todosService.create(input);
  }),
});

// Mobile (apps/mobile/app/index.tsx)
const { data: todos } = trpc.todos.list.useQuery();
const createMutation = trpc.todos.create.useMutation();
```

### Shared Configuration

All apps and packages share:

- ESLint rules via `@kata/eslint-config`
- TypeScript config via `@kata/typescript-config`
- Prettier config via `@kata/prettier-config`

This ensures consistent code style and quality across the entire codebase.

## 📦 Package Management

This monorepo uses pnpm workspaces for efficient package management:

- Shared dependencies are hoisted to the root
- Each app/package has its own `package.json`
- Workspace protocol (`workspace:*`) for internal dependencies

## 🚀 Deployment

### Backend

```bash
cd apps/backend
pnpm build
pnpm start:prod
```

Outputs to `apps/backend/dist/`

### Mobile

```bash
cd apps/mobile
# For production builds, follow Expo's build guides
eas build --platform android
eas build --platform ios
```

## 📝 Adding New Features

### Add a new tRPC endpoint:

1. Create router in `apps/backend/src/`
2. Register in `apps/backend/src/app.module.ts`
3. Types automatically sync to mobile app

### Add a new screen to mobile app:

1. Create file in `apps/mobile/app/`
2. Expo Router automatically handles routing
3. Use tRPC hooks for data fetching

## 🔧 Developer Experience

### Git Hooks (Husky + lint-staged)

Pre-commit hooks automatically enforce code quality:

- **Automatic formatting**: Prettier runs on staged files
- **Linting**: ESLint with auto-fix on TypeScript/JavaScript files
- **Type checking**: TypeScript type checking on backend and mobile apps

Hooks run only on staged files for optimal performance.

### Environment Variable Validation

Type-safe environment validation using Zod:

**Backend** (`packages/env/backend.ts`):

```typescript
import { backendEnv } from '@kata/env/backend';

console.log(backendEnv.PORT); // number (validated)
console.log(backendEnv.NODE_ENV); // 'development' | 'production' | 'test'
```

**Mobile** (`packages/env/mobile.ts`):

```typescript
import { mobileEnv } from '@kata/env/mobile';

console.log(mobileEnv.EXPO_PUBLIC_TRPC_URL); // string (validated URL)
```

Environment variables are validated at startup, failing fast with clear error messages.

### Path Aliases

Clean imports using TypeScript path aliases:

**Backend**:

```typescript
import { formatDate } from '@/utils'; // vs ./src/utils
import { APP_NAME } from '@/common'; // vs ./src/common
import { TodosService } from '@/modules/todos'; // vs ./src/modules/todos
```

**Mobile**:

```typescript
import { useDebounce } from '@/hooks'; // vs ./hooks
import { COLORS } from '@/constants'; // vs ./constants
import { TodoList } from '@/components/todos'; // vs ./components/todos
```

### API Documentation

Auto-generated API documentation using TypeDoc:

```bash
# Generate documentation
pnpm docs:generate

# Generate and serve at http://localhost:8081
pnpm docs:serve
```

Documentation includes:

- All exported APIs from packages
- Backend module documentation
- Type definitions and interfaces
- Usage examples from JSDoc comments

## 🤝 Contributing

1. Follow the established code style (enforced by ESLint/Prettier and Git hooks)
2. Write tests for new features
3. Add JSDoc comments for public APIs (automatically documented)
4. Use conventional commit messages
5. Pre-commit hooks will automatically format and lint your code

## 📄 License

UNLICENSED - Private project

---

Built with ❤️ using modern TypeScript tooling
