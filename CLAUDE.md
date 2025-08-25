# CLAUDE.md

Follow these rules at all times @/rules

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is an Expo React Native application created with `create-expo-app`. The project uses Expo SDK ~53.0 with React 19.0.0 and React Native 0.79.6, targeting iOS, Android, and web platforms with file-based routing via Expo Router.

## Development Commands

```bash
# Install dependencies
npm install

# Start development server (shows QR code for Expo Go)
npm start
# or
npx expo start

# Start for specific platforms
npm run android    # Start with Android emulator
npm run ios        # Start with iOS simulator  
npm run web        # Start web development server

# Linting
npm run lint       # Run ESLint with Expo configuration

# Reset project (moves existing files to app-example/)
npm run reset-project
```

## Architecture & Structure

### File-based Routing
The app uses Expo Router with file-based routing in the `/app` directory:
- `app/_layout.tsx` - Root layout with navigation theme provider
- `app/(tabs)/` - Tab-based navigation group
  - `_layout.tsx` - Tab layout configuration
  - `index.tsx` - Home tab screen
  - `explore.tsx` - Explore tab screen
- `app/+not-found.tsx` - 404 screen

### Key Directories
- `components/` - Reusable React components including themed components and UI elements
- `constants/` - Application constants (Colors, etc.)
- `hooks/` - Custom React hooks (useColorScheme, useThemeColor)
- `assets/` - Static assets (fonts, images)

### Theming System
- Supports automatic dark/light theme switching
- Uses `@react-navigation/native` themes (DarkTheme/DefaultTheme)
- Custom color scheme detection via `useColorScheme` hook
- Themed components (`ThemedText`, `ThemedView`) for consistent styling

### Path Aliases
TypeScript is configured with `@/*` path alias pointing to the project root for cleaner imports.

### Platform Support
- **iOS**: Tab bar uses blur effects and absolute positioning
- **Android**: Edge-to-edge display enabled
- **Web**: Uses Metro bundler with static output

## Development Notes

- New architecture enabled (`newArchEnabled: true`)
- Custom fonts loaded via `expo-font` (SpaceMono)
- Haptic feedback integrated in tab navigation
- ESLint configured with Expo's flat config
- TypeScript strict mode enabled