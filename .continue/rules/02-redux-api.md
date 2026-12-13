---
name: Redux and RTK Query Standards
globs:
  - "src/store/**/*.js"
alwaysApply: false
description: Redux Toolkit, RTK Query, auth persistence, cache, and API conventions
---

# Redux and RTK Query Standards

## Store
- Export one configured store from `src/store/store.js`.
- Add reducers to the store and include `baseApi.middleware`.
- Use createSlice for client state and createAsyncThunk only for asynchronous device/storage or cross-system operations.
- Export selectors rather than reading nested state directly in components.

## API
- Inject endpoints into `baseApi.injectEndpoints`.
- Keep the shared base URL and Authorization header in `baseApi.js`.
- Normalize response shapes with `transformResponse` when compatible API variants exist.
- Use tags for track/profile cache invalidation.
- Use `.unwrap()` for mutation success and error control.
- Preserve the central 401 handler; it must clear auth and reset API state.

## Auth
- AsyncStorage key: `tracks_auth_token`.
- Hydrate auth through `hydrateAuth` before rendering the main navigator.
- Persist tokens only through `persistSession`.
- Clear credentials and API state together on sign-out or 401.
- Never include passwords or token values in logs or memory files.

## Location
- Keep recording UI state in `locationSlice.js`.
- Location points use timestamp plus nested coords.
- Reset recording state on session clear.
