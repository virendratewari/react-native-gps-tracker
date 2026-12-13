# Project Tech Stack Reference

This document provides a fast reference for `tracks`, an Expo React Native GPS tracker client.

## Runtime and Core Stack
- Expo SDK `~58.1.2`
- React `19.3.0`
- React Native `0.88.2`
- React Navigation v7: native stack and bottom tabs
- Redux Toolkit `^2.16.0` and React Redux `^9.3.1`
- RTK Query injected API slices
- AsyncStorage `2.2.0`
- Expo Location `~58.0.24`
- Expo Status Bar `~58.0.6`, Safe Area Context `~5.11.1`, Expo Vector Icons `^15.0.2`
- Package manager: npm (`package-lock.json`)

## Application Layout
- `App.js`: Redux Provider, safe-area/status setup, auth hydration, login and authenticated navigators
- `src/screens/`: screen components and navigation flows
- `src/components/AuthForm.js`: shared sign-up/sign-in form
- `src/store/store.js`: Redux store and RTK Query middleware
- `src/store/authSlice.js`: JWT persistence and auth selectors
- `src/store/locationSlice.js`: recording state and collected location points
- `src/store/api/baseApi.js`: shared base URL, Bearer header, 401 handling
- `src/store/api/authApi.js`: login, registration, and profile endpoints
- `src/store/api/tracksApi.js`: track CRUD endpoints and cache tags
- `src/utils/`: API error and track-stat formatting helpers
- `app.json`: Expo configuration and permissions

## API Contract
- Default API base: Android emulator `http://10.0.2.2:3000`, iOS simulator/web `http://localhost:3000`
- Override with `EXPO_PUBLIC_API_URL`, preferably for a physical device
- Protected endpoints receive `Authorization: Bearer <token>`
- On 401, the shared base query clears the session and cached API state
- Auth endpoints:
  - `POST /user/register`
  - `POST /user/login`
  - `GET /user/profile`
- Track endpoints:
  - `GET /tracks`
  - `GET /tracks/:id`
  - `POST /tracks`
  - `PATCH /tracks/:id`
  - `DELETE /tracks/:id`

## Common Commands
| Task | Command |
| --- | --- |
| Install dependencies | `npm install` |
| Start Metro | `npm start` |
| Run Android | `npm run android` |
| Run iOS | `npm run ios` |
| Run web | `npm run web` |
| Expo configuration check | `npx expo-doctor` |
| Clear Metro cache | `npx expo start --android -c` |

## Continue Workspace Guidance
- Rules live in `.continue/rules/`.
- Invokable prompts live in `.continue/prompts/`.
- Verified architecture and current work state live in `.continue/memory/`.
- Do not place credentials or `.env` values in docs, memory, prompts, or source.
