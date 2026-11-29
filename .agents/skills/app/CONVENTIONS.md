# Conventions

Apply these conventions when creating or modifying that kind of resource. Read the reference linked in the relevant section when creating that kind of resource.

## Files and folders

- Use `kebab-case` for new files and folders names.
- Use `PascalCase` for React component names.
- Keep a page-specific component in that page's folder.
- Move a component to `app/components/` when it is used by two or more pages.

## Components Structure

Create each new component in its own folder. See how a component can built at `./references/project/component`.

- Components will use Tailwind CSS.

## Routes

- Routes in this project can be understand reading `app/routes`.

## Code Commentary

- Don't add comments to explain same thing as the code expression by default.

## Custom Services

The services in this project will be used to make API calls; create a new service using `app/services/api-client.ts` based on the requirements of the specific hook that needs it. Refer to `./references/project/services` to understand what a service is.

## Custom Hooks

Create hooks for CRUD (CREATE, READ, UPDATE and DELETE) operations with `@tanstack/react-query` only when a feature needs a hook like using an API to GET data. Place hooks in `app/hooks` and will use services `app/services` according necessity. Read `./references/project/hooks` to understand a hook. 

## DTOs

DTOs (Data Transfer Object) will use in this project only for contracts, create DTOs from `app/dto` when a service needs a contract.

- DTOs will use in services parameters or response.
- Read `./references/project/dto` to understand a DTO. 

It's able to expand to another types DTO according necessity.

## Types 

Create and place a Type in `app/types` when it is used by two or more components. 

- Types will use in components parameters.
- Read `./references/project/types` to understand a Type.