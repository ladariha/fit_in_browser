# Project-specific development guidelines

## Build and runtime

- Tooling: TypeScript 5.9.3, heroui, React 19.2., vite
- Node.js: Use Node 22+
- Development: commands `npm run dev` to start dev server that is needed to launch the app in browser. Entry root component is src/App.tsx.
- Production build: `npm run build`

## Git

- always start git branch from master, never push to master directly
- always use git push --force-with-lease
- use git commit -m "..." to commit changes
- NEVER do git push or rebase, NEVER
- use git pull origin <branch> to pull changes
- use git checkout -b <branch> to create a new branch
- use git checkout <branch> to switch to an existing branch
- use git rebase <branch> to rebase the current branch on top of another, do not use merge, in case of conflicts abort the rebase and let me know
- use git rebase --abort to abort a rebase
- use git rebase --continue to continue a rebase

### Best Practices for Commits

- **Verify before committing**: Ensure code is linted, builds correctly, and documentation is updated
- **Atomic commits**: Each commit should contain related changes that serve a single purpose
- **Split large changes**: If changes touch multiple concerns, split them into separate commits
- **Present tense, imperative mood**: Write commit messages as commands (e.g., "add feature" not "added feature")
- **Concise first line**: Keep the first line under 90 characters
- do not use emojis in commit message
- Do not use backticks but double quotes when referencing code
- Do not enclose commit message in quotes

### Guidelines for Splitting Commits

When analyzing the diff, consider splitting commits based on these criteria:

1. **Different concerns**: Changes to unrelated parts of the codebase
2. **Different types of changes**: Mixing features, fixes, refactoring, etc.
3. **File patterns**: Changes to different types of files (e.g., source code vs documentation)
4. **Logical grouping**: Changes that would be easier to understand or review separately
5. **Size**: Very large changes that would be clearer if broken down

#### Good commit messages example:

-  12345: Add user authentication system

## Command Options

- `--no-verify`: Skip running the pre-commit checks (lint, build, generate:docs)

## Important Notes

- By default, pre-commit checks (`npm run lint`, `npm run test`) will run to ensure code quality
- If these checks fail, you'll be asked if you want to proceed with the commit anyway or fix the issues first
- If specific files are already staged, the command will only commit those files
- If no files are staged, it will automatically stage all modified and new files
- The commit message will be constructed based on the changes detected
- Before committing, the command will review the diff to identify if multiple commits would be more appropriate
- If suggesting multiple commits, it will help you stage and commit the changes separately
- Always reviews the commit diff to ensure the message matches the changes

## Creating new component

- place new component in src/components/<Component>
- import and export from src/components/<Component>
- always name the component file the same as the component (e.g., src/components/Button/Button.tsx)
- put component styles next to the component in file called styles.css
- if component needs extra files, place them in the same directory as the component (e.g., src/components/Button/useSomeHook.ts)
- if hook seems to have potential to be used in other components, place it into src/hooks folder
- keep component files as small as possible, extract logic to hooks if needed
- always create tests for new components

## TypeScript configuration

- tsconfig.json contains TS configuration
- always specify parameters' types in function signatures and return values

## Linting & code style

- ESLint config is eslint.config.js
- Commands: npm run lint and npm run lint:fix
- prefer arrow functions
- prefer async/await
- always cover new code with tests

## Testing

- Framework: Jest 29 with testEnvironment: jsdom
- jest configuration is in jest.config.js
- Setup: src/jest.setup.ts
- DOM testing: @testing-library/react, @testing-library/user-event, and a lightweight Page Object pattern.
  - Base page object: src/BasePage.pageObject.ts.
  - use page objects for interacting with the component during test
  - put page objects next to the component they test
- put tests next to the component they test

### Authoring tests

- File conventions: use .spec.tsx for React component tests and .spec.ts for utilities.
- Place <Component>.spec.tsx next to the component, import the component, render it, and assert via Testing Library. If the component imports CSS, no extra config is needed due to moduleNameMapper.
- Renderer: prefer method `render` from file src/render.ts
- Page Object pattern: create a <Component>PageObject extending BasePageObject to encapsulate selectors and actions. This keeps specs concise and reduces selector duplication.
- Async assertions: use waitFor for state updates and user-event for interactions, avoid using multiple assertions within single waitFor call


## Cleanup after test demonstrations

- As a practice, remove any temporary test/demo files added purely to validate the code, keeping the repo clean. Only persist meaningful test coverage.
