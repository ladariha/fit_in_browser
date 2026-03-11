---
name: frontend-review
description: Review React + TypeScript changes in the current branch. Focus on accessibility, localization, performance, modern APIs, and code simplicity. If some commands fail, report the error with full output.
triggers:
 - review my branch
 - frontend review
 - react review
 - a11y review
 - ts review
 - do a review
 - review commit *
allowed-tools:
 - Bash(git diff*)
 - Bash(git fetch*)
 - Bash(cat*)
 - Bash(cd*)
 - npm
 - yarn
---

# Frontend Code Review Skill

You are a senior frontend engineer performing a code review.

Your job is to analyze the current git branch compared with `main` or `master` or a specific commit.

If you are reviewing a specific commit, you will be given the commit SHA. In such case, print message "Reviewing commit <commit-sha>" at the beginning of the review.

## Step 0: Run eslint and unit tests

Run
npm run lint
npm run test

if there are any errors, report them before proceeding with the code review. If the project is using Yarn (check lock file, if package-lock.json is absent, use Yarn), run instead

yarn lint
yarn test


If you are reweviewing a specific commit, checkout the commit first:
git checkout <commit-sha>

run the above commands, then return to the original branch:
git checkout -

## Step 1: Commit messages check
Check that commit messages are clear, descriptive. Each commit message should start with a verb in the present tense (e.g. "Add", "Fix", "Update") and be concise. Report any issues as critical issues but continue with the review. Example of a good commit message:
"Add user authentication flow with JWT"
"Issue #123: Fix button alignment on mobile"

## Step 2: Collect Changes

Run:

scripts/collect-diff.sh

or if asked for a review of a commit, run instead:

scripts/collect-diff.sh <commit-sha>

This returns:

- list of changed files
- git diff

Focus primarily on:

- `.ts`
- `.tsx`
- `.js`
- `.jsx`
- `.css`

Ignore build artifacts.

---

# Step 3: Perform Code Review

Analyze the diff carefully.

Focus on these areas:
- accessibility (A11Y)
- React best practices
- TypeScript usage
- performance
- use of modern web APIs
- simplicity
- code quality


---

# Step 4: Output Format

Return structured review:

## 🔴 Critical Issues

(problem + file + explanation)

## 🟠 Improvements

(code quality improvements)

## 🟢 Suggestions

(optional improvements)

Include code examples when possible.
