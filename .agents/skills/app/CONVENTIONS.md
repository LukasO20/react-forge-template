# Conventions

Rules to follow first before creation from user Prompt.

## Files and folders organization

- Use `kebab-case` at files and folders names.
- Export React components with `PascalCase` names from own it `index.ts file`.
- Keep a component on a page when used only by it.
- Move a component to `app/components` when two or more pages use it.

## Components Structure

Keep related files together when it becomes easier to maintain.
Don't create auxiliary files in advance.

Example about a component structure:

  user-profile-card/
    index.ts
    user-profile-card.tsx
    helper.ts
    constants.ts

Example about index.ts component:

  user-profile-card.tsx - `export default const UserProfileCard`,
  index - `import { default } from './user-profile-card.tsx'`

## Constants and auxiliary Functions

- Create `constants.ts` only when need to save constants data.
- Create `helper.ts` only when have auxiliary specify function on that page.
- Don't create these files in advance if they will be empty.

## Code Commentary

- Don't add comments to explain same thing as the code expression.
- Add comments only if is necessary to explain a logic but allowed by developer prompt.