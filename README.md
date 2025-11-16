# AwesomeStarter

A clean React Native starter project with TypeScript, following official React Native documentation recommendations.

## Features

- Bare React Native (no Expo)
- TypeScript configured with path aliases (`@/*` → `src/*`)
- Metro bundler with modern configuration
- Babel with module-resolver
- Jest + React Native Testing Library
- ESLint + Prettier
- Clean folder structure in `src/`

## Prerequisites

- Node.js >= 18
- React Native development environment setup
  - For iOS: Xcode, CocoaPods
  - For Android: Android Studio, JDK

See [React Native Environment Setup](https://reactnative.dev/docs/environment-setup) for detailed instructions.

## Installation

```bash
# Install dependencies
npm install

# iOS only - Install pods
cd ios && pod install && cd ..
```

## Running the App

```bash
# Start Metro bundler
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android
```

## Available Scripts

- `npm start` - Start Metro bundler
- `npm run ios` - Run app on iOS simulator
- `npm run android` - Run app on Android emulator
- `npm test` - Run Jest tests
- `npm run typecheck` - Check TypeScript types
- `npm run lint` - Lint code with ESLint

## Project Structure

```
src/
├── App.tsx                 # Main app component
├── screens/                # Screen components
│   └── HomeScreen.tsx
├── components/             # Reusable components
│   └── CommonText.tsx
├── hooks/                  # Custom React hooks
│   └── useExample.ts
├── services/               # API services
│   └── api.ts
├── utils/                  # Utility functions
│   └── format.ts
├── theme/                  # Theme configuration (colors, spacing, etc.)
│   └── index.ts
├── assets/                 # Images, fonts, etc.
│   └── images/
└── __tests__/              # Test files
    └── App.test.tsx
```

## Path Aliases

This project uses path aliases for cleaner imports:

```typescript
// Instead of
import Component from '../../../components/Component';

// You can use
import Component from '@/components/Component';
```

The `@/*` alias is configured in:
- `tsconfig.json` - For TypeScript
- `babel.config.js` - For runtime resolution
- `jest.config.js` - For tests

## Testing

Tests are located in `src/__tests__/` and use React Native Testing Library.

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage
```

## TypeScript

TypeScript is configured with strict mode. Run type checking with:

```bash
npm run typecheck
```

## Learn More

- [React Native Documentation](https://reactnative.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [React Native Testing Library](https://callstack.github.io/react-native-testing-library/)
