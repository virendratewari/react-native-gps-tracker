# Tracks

A React Native (Expo SDK 58) mobile application with authentication and track management flows built using React Navigation v7.

## Tech Stack

- **Expo**: `~58.1.2`
- **React / React Native**: `19.3.0` / `0.88.2`
- **Navigation**: `@react-navigation/native`, `@react-navigation/native-stack`, `@react-navigation/bottom-tabs` (v7)
- **Safe Area & Icons**: `react-native-safe-area-context`, `react-native-screens`, `@expo/vector-icons`

## Prerequisites

1. **Node.js & npm** (Node.js 20+ recommended; verified with Node v22.23.3 and npm 10.9.9).
2. **Android Studio & Android SDK**:
   - Install [Android Studio](https://developer.android.com/studio).
   - In Android Studio **SDK Manager**, ensure the following are installed:
     - **Android SDK Platform** (e.g., Android 14 / API 34 or newer)
     - **Android SDK Platform-Tools** (`adb`)
     - **Android Emulator**
     - An **Android System Image** (e.g., Google Play / Google APIs x86_64 or arm64)

## Step-by-Step: Running on the Android Emulator

### 1. Configure Android Environment Variables

Add the Android SDK paths to your shell profile (`~/.bashrc`, `~/.zshrc`, etc.):

```bash
export ANDROID_HOME="$HOME/Android/Sdk"
export PATH="$PATH:$ANDROID_HOME/emulator:$ANDROID_HOME/platform-tools:$ANDROID_HOME/cmdline-tools/latest/bin"
```

Reload your shell configuration:

```bash
source ~/.bashrc   # or source ~/.zshrc
```

Verify `adb` and `emulator` are available:

```bash
adb version
emulator -version
```

### 2. Create or List an Android Virtual Device (AVD)

Check if an emulator already exists:

```bash
emulator -list-avds
```

If no AVD is listed, create one via **Android Studio -> Device Manager -> Create Virtual Device** (e.g., Pixel 8 with API 34 and Google Play), or via CLI:

```bash
sdkmanager "system-images;android-34;google_apis_playstore;x86_64"
avdmanager create avd -n Pixel_8_API_34 -k "system-images;android-34;google_apis_playstore;x86_64" -d "pixel_8"
```

### 3. Start the Android Emulator

Launch your AVD (replace `Pixel_8_API_34` with your AVD name from `emulator -list-avds`):

```bash
emulator -avd Pixel_8_API_34 &
```

Wait until the Android home screen finishes booting, then verify ADB sees the device as `device` (not `offline`):

```bash
adb devices
```

Expected output:

```text
List of devices attached
emulator-5554   device
```

### 4. Install Project Dependencies

From the project root:

```bash
npm install
```

(Optional) Run Expo's health check to verify configuration and native package compatibility:

```bash
npx expo-doctor
```

### 5. Start the App on the Android Emulator

Run:

```bash
npm run android
```

(Equivalent to `npx expo start --android`.)

What happens next:
1. Metro Bundler starts on port `8081` and sets up `adb reverse` forwarding to the emulator.
2. Expo CLI detects the running emulator and launches **Expo Go** automatically.
3. If Expo Go is not installed (or an update is prompted in the terminal), accept the prompt (`Y`) to let Expo CLI install/update Expo Go on the emulator.
4. Once bundled, the **Tracks** app opens on the **Sign Up for Tracks** screen.

### 6. Navigating the App

- **Login Flow**:
  - Switch between **Sign Up** and **Sign In** screens using the link below the submit button.
  - Tap **Sign Up** or **Sign In** to enter the main app.
- **Main Flow**:
  - **Tracks** tab: Browse tracks and tap any track to view **Track Detail**.
  - **Add Track** tab: Enter a track name and tap **Save Track** to add it to the list.
  - **Account** tab: View the signed-in email and tap **Sign Out** to return to the login flow.

## Available Scripts

| Script | Description |
| --- | --- |
| `npm start` | Start the Expo Metro development server |
| `npm run android` | Start Metro and launch the app on a connected Android emulator/device |
| `npm run ios` | Start Metro and launch the app on an iOS simulator (macOS only) |
| `npm run web` | Start the app in a web browser |

## Useful Metro Shortcuts

While `npm run android` is running in the terminal:
- Press `a` to re-open the app on Android
- Press `r` to reload the app
- Press `m` to toggle the developer menu on the emulator

## Troubleshooting

- **No Android device found / emulator offline**:
  Run `adb kill-server && adb start-server && adb devices` and ensure the emulator has finished booting.
- **Metro port `8081` already in use**:
  Stop the existing Metro process or run `npx expo start --android --port 8082`.
- **Stale bundle or cache issues**:
  Clear Metro cache with:
  ```bash
  npx expo start --android -c
  ```
- **Expo Go version mismatch**:
  Uninstall Expo Go from the emulator (`adb uninstall host.exp.exponent`) and re-run `npm run android` so Expo CLI installs the matching Expo Go version for SDK 58.

## Project Structure

```text
tracks/
├── App.js                        # Root navigators (LoginFlow, TrackListFlow, MainFlow)
├── app.json                      # Expo SDK 58 configuration and plugins
├── babel.config.js               # Babel preset for Expo
├── package.json                  # Upgraded dependencies and scripts
└── src/
    ├── components/
    │   └── AuthForm.js           # Shared sign-in / sign-up form
    ├── store/
    │   ├── api/                  # Shared RTK Query API and feature endpoints
    │   ├── authSlice.js          # JWT persistence and auth state
    │   ├── locationSlice.js      # Recording state and route points
    │   └── store.js              # Redux Toolkit store
    ├── utils/
    │   ├── formatTrackStats.js   # Distance, duration, and point formatting
    │   └── getApiErrorMessage.js # Human-readable RTK Query errors
    └── screens/
        ├── AccountScreen.js
        ├── SigninScreen.js
        ├── SignupScreen.js
        ├── TrackCreateScreen.js
        ├── TrackDetailScreen.js
        └── TrackListScreen.js
```
# react-native-gps-tracker
