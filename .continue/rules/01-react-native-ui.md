---
name: React Native UI Standards
globs:
  - "App.js"
  - "src/components/**/*.js"
  - "src/screens/**/*.js"
alwaysApply: false
description: React Native component, navigation, accessibility, and styling conventions
---

# React Native UI Standards

## Components
- Use functional components and React hooks.
- Use `StyleSheet.create` for component styles.
- Preserve safe-area handling and `KeyboardAvoidingView` behavior.
- Keep JSX readable and avoid introducing TypeScript or class components.
- Reuse `AuthForm` for sign-in and sign-up flows.

## Navigation
- Preserve route names and pass `trackId` plus an optional `track` fallback through `TrackDetail`.
- Return to nested track lists using `navigation.navigate("trackListFlow", { screen: "TrackList" })` when appropriate.
- Use `navigation.goBack()` or `setParams` intentionally rather than replacing navigator state implicitly.

## UX
- Disable mutation controls while requests are pending.
- Show loading indicators for initial loads and mutations.
- Show retry actions for recoverable list/detail query failures.
- Trim text inputs before submission.
- Confirm destructive actions with `Alert.alert`.
- Use `getApiErrorMessage` for server-backed failures.
- Preserve the existing light, slate/blue/red visual language unless the task explicitly requests redesign.

## Platform and Permissions
- Respect iOS, Android, and web differences.
- Avoid hard-coded platform host URLs; use `EXPO_PUBLIC_API_URL` or `Platform.select` behavior in `baseApi.js`.
- Treat location permission and watcher lifecycle as explicit async work with cleanup.
