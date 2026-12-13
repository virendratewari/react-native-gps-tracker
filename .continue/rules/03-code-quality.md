---
name: Code Quality and Validation
globs:
  - "src/**/*.js"
  - "App.js"
alwaysApply: false
description: Code style, error handling, testing, and validation for the Tracks app
---

# Code Quality and Validation

- Match existing semicolons, quote style, two-space indentation, and ES module syntax.
- Preserve import grouping and existing file conventions.
- Make only the smallest complete change for the requested behavior.
- Handle mutation/query errors instead of swallowing them silently.
- Validate required IDs, names, and location arrays before API mutations.
- Avoid unnecessary casts, mocks, or invented abstractions.
- Keep network, formatting, and pure utility logic testable.
- Reuse `getApiErrorMessage` and `getTrackStats`.
- No test script currently exists; do not claim tests pass unless one is run.
- Minimum validation should include `node --check <changed-js-file>` for changed JavaScript and `npx expo-doctor` when dependencies or Expo configuration change.
- Run `npm run android` or `npm run web` for focused UI validation when the environment provides a target.
