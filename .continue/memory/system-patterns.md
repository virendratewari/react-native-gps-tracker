# System Patterns & Conventions Memory

## Navigation
- `App.js` contains a login native-stack flow and a bottom-tab main flow.
- The Tracks tab is itself a native-stack flow containing list and detail screens.
- Preserve route names already used by the app: `Signup`, `Signin`, `trackListFlow`, `TrackList`, `TrackDetail`, `TrackCreate`, and `Account`.
- Navigate to nested screens by preserving the existing stack/tab route structure.

## Redux and RTK Query
- Store auth, location, and API state in `src/store/store.js`.
- Feature API modules should inject endpoints into `baseApi`; do not create separate network clients by default.
- Use `.unwrap()` when mutations need explicit success/error control.
- Use generated hooks for component loading, fetching, and error state.
- Preserve RTK Query cache tag invalidation:
  - Track list mutations invalidate `Track` list cache.
  - Track detail mutations invalidate the affected track ID.
  - Profile queries provide `Profile`.
- A 401 response is handled centrally by `baseQueryWithAuthCheck`.

## Authentication
- JWT storage key is `tracks_auth_token` in AsyncStorage.
- Auth hydration must finish before RootNavigator renders authenticated or login navigation.
- Sign-up/login mutations receive fallback user data while profile can refresh complete user data.
- Clear auth and RTK Query state together on sign-out and unauthorized 401 responses.

## UI and Error Handling
- Keep reusable form behavior in `src/components/AuthForm.js`.
- Use `StyleSheet.create` in screen components and match the existing slate/blue/red palette unless the task changes design intentionally.
- Trim user-entered names and emails before submission.
- Disable mutating controls while requests are pending.
- Surface server errors through `getApiErrorMessage(error, fallback)`.
- Use `TouchableOpacity`, `ActivityIndicator`, and existing loading/error patterns consistently.

## GPS and Track Data
- Track locations use `{ timestamp, coords: { latitude, longitude, altitude, accuracy, heading, speed } }`.
- Track IDs may appear as `_id` or `id`; components should preserve support for both forms.
- `getTrackStats.js` owns distance/duration/point formatting and Haversine calculations.
- Expo Location permission prompts and location watchers must be cleaned up or unsubscribed.
