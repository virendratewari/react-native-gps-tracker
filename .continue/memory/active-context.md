# Active Context & Working Memory

*Last Updated: 2026-12-13*

## Current Project State
- This repository is an Expo React Native client for authentication and GPS track management.
- The application has been migrated from a local AppContext implementation to Redux Toolkit and RTK Query.
- Auth state is hydrated from AsyncStorage and persisted as a JWT token.
- Track screens support list, detail, create, rename, and delete flows.
- Live GPS recording is not yet implemented; track creation currently supports optional sample GPS locations.

## Verified Architecture
- `App.js` decides between login and authenticated flows after auth hydration.
- `src/store/store.js` owns auth, location, and API state.
- `src/store/api/baseApi.js` provides the API base URL, Authorization header, and 401 session cleanup.
- Auth mutations persist sessions through `persistSession`; profile queries update Redux user state.
- Track mutations invalidate list/detail RTK Query cache tags.
- `locationSlice.js` tracks whether recording is active and temporarily holds location points, but it is not yet wired to a production recorder in `TrackCreateScreen.js`.

## Known Notes and Backlog
- Replace sample route creation with Expo Location permission/request logic and continuous location updates.
- Add live foreground/background location tracking to `locationSlice.js`.
- Add automated tests and a test script; `package.json` currently has no test runner script.
- Keep API URL handling synchronized with Android emulator, iOS simulator, web, and physical-device environments.
- Validate navigation route params and track IDs defensively.
- Update `.continue/memory/` after architecture or dependency changes that should persist across sessions.
