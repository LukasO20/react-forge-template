# Conventions

Apply these conventions when creating or modifying that kind of resource. Read the reference linked in the relevant section when creating that kind of resource.

## Files and folders

- Use `kebab-case` for new files and folders names.
- Use `PascalCase` for React component names.
- Keep a page-specific component in that page's folder.
- Move a component to `app/components/` when it is used by two or more pages and remove it empty folder.

## Components Structure

Create each new component in its own folder.
Read the examples in `./references/project/component` and follow the component structure they demonstrate.

- Use Tailwind CSS utility classes to style components.
- When a conditional combines multiple boolean expressions, extract them into a named `const` if the name makes the condition easier to understand.
- Give boolean constants and variables intention-revealing names. Prefer prefixes such as `is`, `has`, `can`, or `should`.
- If a component has an auxiliary function, create the function as an arrow function like `const functionName = () => ...`. When it has more than one arrow function, consider create a constant file. Read `./references/project/component/constant.ts` to understand how works.

Example:

```ts
const canSubmit = isFormValid && hasPermission;
```

## Component Vitest

Create a test using `Vitest` for components when it renders two or more child components, or when it is located in `app/components/` and requires the use of properties (props) for its functionality.

Read the examples in `./references/project/component/component.test.tsx` and follow the component structure they demonstrate.

- Add Vitest component tests only if the component has some feature which requires user interation.
- Update a component's tests when changes affect its behavior.
- For shared components, test shared behavior in the component's own tests. Do not duplicate the same assertions in every component that uses it.

## Routes

- Routes in this project can be understand reading `app/routes`.

## Code Commentary

- Don't add comments to explain same thing as the code expression by default.

## Custom Services

The services in this project will be used to make API calls; create a new service using `app/services/api-client.ts` based on the requirements of the specific hook that needs it. Read `./references/project/services` to understand how a service can builded.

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

## Tailwind Setup

- Prefer semantic tokens or core values ​​from the project’s configured palette, such as `bg-primary` or `bg-green-300`.
- Avoid hardcoded arbitrary values, such as `bg-[#19392d]`, `text-[#f5f5f5]`, and `p-[13px]`.
- If the required value is not in the palette, first look for an existing token that represents the intended visual purpose.
- Only use arbitrary values ​​when there is a specific visual requirement that cannot be met by existing tokens.
- If an arbitrary value is truly necessary and will be reused, consider adding it to the project theme as a named token.