---
name: setup
description: Configure a newly cloned React Forge project with its project name and API settings. Use when the user asks to initialize, how project works or personalize a fresh clone.
---

# Set up a React Forge project

Use this workflow only for initial setup of a cloned React Forge template.
Do not use it for ordinary feature requests.

## Inputs

- Project name: required.
- Application title: optional; use the project name when omitted.
- API base URL: optional; leave the template placeholder unchanged when omitted.

## Workflow

1. Inspect `package.json`, `package-lock.json`, `index.html`,
   `app/routes/__root.tsx`, and `app/services/api-client.ts`.
2. Check whether the files still contain template defaults. Preserve values
   that already appear customized.
3. Update the project name and application title using the supplied values.
4. Update the API base URL only when the user provides one.
5. Do not add product pages, components, services, or dependencies as part
   of initial setup.
6. Use the package manager indicated by the lockfile and existing scripts.

## Completion

Report which values were configured and which template placeholders remain.