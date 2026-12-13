---
name: Core React Native Architecture
globs:
  - "App.js"
  - "src/**/*.js"
alwaysApply: true
description: Core repository layout and modification principles for the Tracks app
---

# Core React Native Architecture

You are assisting with `tracks`, an Expo React Native GPS tracking client.

## Architecture
- `App.js` wires Redux, safe areas, status bar, auth hydration, and React Navigation.
- `src/screens/` contains route-level UI and navigation behavior.
- `src/components/` contains reusable presentation and form components.
- `src/store/` owns global auth, recording, and API state.
- `src/store/api/` owns RTK Query endpoints and shared HTTP behavior.
- `src/utils/` owns small pure helpers for formatting and error handling.

## Modification Rules
- Preserve established navigation route names and nested stack/tab structure.
- Keep network calls in RTK Query endpoints, not ad hoc in screens.
- Keep global state in Redux slices and server/cache state in RTK Query.
- Keep components focused: navigation and mutations belong in screens or hooks, while reusable fields stay in components.
- Check `package.json` before adding dependencies.
- Use surgical diffs and preserve existing behavior unrelated to the request.
- Use existing helper patterns before duplicating logic.
- Update relevant rules, memory, README, or `.env` documentation when architecture or environment behavior changes.
