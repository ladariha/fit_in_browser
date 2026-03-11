# Project conventions and rules

## Accessibility (A11Y)

Detect:

- missing `alt`
- missing `aria-*`
- incorrect semantic HTML
- divs used instead of buttons
- missing keyboard support
- incorrect roles

Example issue:

BAD

<button onClick={save} />

GOOD

<button aria-label="Save settings" onClick={save} />

---

## React Best Practices

Detect:

- missing `key` in lists
- incorrect hook dependencies
- unnecessary `useEffect`
- derived state
- large components (>200 lines)
- logic inside render
- use functional React components
- memoize expensive computations
- avoid unnecessary re-renders
- prefer virtualization for large lists

Prefer:

useMemo
useCallback
React.memo

only when useful.

---

## TypeScript

Avoid:

- `any`
- unsafe casts
- implicit types

Prefer:

- strict types
- generics
- discriminated unions

---

## Performance

Look for:

- heavy computation in render
- large arrays mapped repeatedly
- missing virtualization
- unnecessary rerenders
- unnecessary libraries
- Memory leaks
- O(n^2) or worse operations
- Unnecessary nested loops
- Inefficient data structures
- Synchronous blocking calls
- Missing caching opportunities

---

## Modern Web APIs

Suggest replacing libraries with native APIs when possible.

Examples:

lodash debounce → AbortController / requestIdleCallback

moment → Intl.DateTimeFormat

axios → fetch

uuid library → crypto.randomUUID()

---

## Simplicity

Prefer:

- fewer abstractions
- return early
- prefer arrow functions, const over let, async and await
- fewer dependencies
- readable code
- smaller components

Avoid:

- premature optimization
- unnecessary custom hooks

--

## Code Quality

- Check
  - security vulnerabilities (OWASP Top 10)
  - performance bottlenecks
  - code maintainability
  - Code duplication
  - Complex functions (cyclomatic complexity)
  - Missing abstractions
  - methods with too many lines (> 100, or >300 for React components)
  - breaking changes
  - API compatibility
  - Test coverage gaps
  - Documentation needs
  - consistency with project conventions
  - Proper separation of concerns
  - avoid large UI frameworks or libraries (lodash, moment.js etc)
  - avoid overengineered code
