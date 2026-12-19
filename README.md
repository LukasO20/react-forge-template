# React Forge

React Forge is a starter template for building React applications with TypeScript. It provides a Vite development workflow, typed routing with TanStack Router, server-state patterns with TanStack Query, Tailwind CSS, and project conventions that help keep features organized as the application grows.

## What is included

- **React and TypeScript** for building typed user interfaces.
- **Vite** for local development and production builds.
- **TanStack Router** for code-based, typed routing.
- **TanStack Query** and a shared API client for server data.
- **Tailwind CSS** for styling.
- **Vitest, ESLint, and Prettier** for testing, code checks, and formatting.
- **Agent skills and examples** that guide common project work.

## Requirements

- Node.js 20.19+ (20.x), 22.13+ (22.x), or 24+.
- npm.

## Getting started

Install the locked dependencies and start the development server:

```bash
npm ci
npm run dev
```

Vite prints the local URL in the terminal. The main commands are:

| Command                | Purpose                                  |
| ---------------------- | ---------------------------------------- |
| `npm run dev`          | Start the local development server.      |
| `npm run build`        | Create a production build in `dist/`.    |
| `npm run preview`      | Preview the production build locally.    |
| `npm run typecheck`    | Check TypeScript types.                  |
| `npm run lint`         | Check code with ESLint.                  |
| `npm run test`         | Run the Vitest suite.                    |
| `npm run format`       | Format project files with Prettier.      |
| `npm run format:check` | Check formatting without changing files. |

### Configure the API

Set the API base URL in [`app/services/api-client.ts`](app/services/api-client.ts) before using the shared `apiRequest` helper. The template currently uses `https://api.example.com` as a placeholder.

## Project structure

```text
app/
  main.tsx                 # React entry point and router provider
  routes/                  # Route definitions and shared route layout
  pages/                   # Page-level components
  services/                # API client and service functions
  styles.css               # Global styles and Tailwind import
.agents/skills/            # Workflows, conventions, and implementation examples
```

Routes are currently defined in code. Add a route with TanStack Router's `createRoute` in `app/routes/index.tsx`, then include it in `rootRoute.addChildren([...])`. The root layout lives in `app/routes/__root.tsx`; page components can live in their own folders under `app/pages/`.

## Agent skills

Skills provide instructions and examples for an AI coding agent working in this repository. The files under `.agents/skills` are references for development; they are not application runtime code.

### Main skills

| File                                                    | What it helps with                                                                                                         |
| ------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| [setup/SKILL.md](.agents/skills/setup/SKILL.md)         | Initializes a fresh clone with a project name, application title, and optional API base URL.                               |
| [app/SKILL.md](.agents/skills/app/SKILL.md)             | Guides feature work in this React template and points to its conventions and examples.                                     |
| [app/CONVENTIONS.md](.agents/skills/app/CONVENTIONS.md) | Defines file naming, component organization, routing, Tailwind, services, hooks, DTOs, shared types, and test conventions. |

### App skill references

| File                                                                                                     | Example or guidance                                        |
| -------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| [component/component.tsx](.agents/skills/app/references/project/component/component.tsx)                 | A component with typed props and a child variant.          |
| [component/component.variant.tsx](.agents/skills/app/references/project/component/component.variant.tsx) | A small component variant that receives props.             |
| [component/helper.ts](.agents/skills/app/references/project/component/helper.ts)                         | Auxiliary functions kept outside component rendering code. |
| [component/constant.ts](.agents/skills/app/references/project/component/constant.ts)                     | Reusable data and default values for a component.          |
| [component/index.ts](.agents/skills/app/references/project/component/index.ts)                           | The component folder's public exports.                     |
| [component/component.test.tsx](.agents/skills/app/references/project/component/component.test.tsx)       | A Vitest example for component behavior.                   |
| [hooks/use-query.ts](.agents/skills/app/references/project/hooks/use-query.ts)                           | A TanStack Query read hook calling a service.              |
| [hooks/use-mutation.ts](.agents/skills/app/references/project/hooks/use-mutation.ts)                     | A TanStack Query mutation hook calling a service.          |
| [services/example.ts](.agents/skills/app/references/project/services/example.ts)                         | Example API operations built on the shared API client.     |
| [dto/example.dto.ts](.agents/skills/app/references/project/dto/example.dto.ts)                           | Example request and response contracts for a service.      |
| [types/example.ts](.agents/skills/app/references/project/types/example.ts)                               | An example type intended for reuse across components.      |

These reference files demonstrate patterns. Adapt them to the feature instead of treating their placeholder data and API paths as production configuration.

## Using the app skill day to day

Use your LLM to build features, pages, and supporting resources, or to find ways to improve your workflow. The project skills guide the LLM to follow the design system and support the application's scalability and maintainability.

Try prompts like these:

- **Build a page feature:** Ask the LLM to follow the app skill and project conventions, keep page-specific components near their page, and use the component examples and the project's Tailwind approach.
- **Add API-backed data:** Ask the LLM to follow the service and DTO examples, and to add a TanStack Query hook when the feature needs cached server data or a mutation.
- **Set up a fresh clone:** Ask the LLM to use the setup skill to configure the project name and application title you provide. Provide an API URL too if one is available.
