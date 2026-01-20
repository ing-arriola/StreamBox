# StreamBox - React Native Carousel App

A React Native Expo application that authenticates against a REST API, renders dynamic carousels, and provides an immersive video playback experience with a modern dark theme.

**Built by Jaime Arriola.**

## Features

- **Authentication Flow**: Login screen with JWT token management
- **Dynamic Carousels**: Supports two types - "thumb" (horizontal) and "poster" (vertical)
- **Lazy Loading Images**: Optimized image loading with expo-image
- **Video Player**: Full-screen playback with custom controls and orientation handling
- **Redux State Management**: Centralized state with Redux Toolkit
- **Dark Theme**: Modern dark UI with purple accents
- **Cross-Platform**: Works on both iOS and Android

## Screenshots

![Screenshot 1](./1.png)
![Screenshot 2](./2.png)
![Screenshot 3](./3.png)

## Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- For iOS: [Xcode](https://developer.apple.com/xcode/) (Mac only)
- For Android: [Android Studio](https://developer.android.com/studio) with an emulator configured

## Installation

1. **Clone the repository** (or navigate to the project directory):

```bash
cd TestToolBox
```

2. **Install dependencies**:

```bash
npm install
```

## Running the App

### Start the Development Server

```bash
npm start
```

This will start the Expo development server and display a QR code.

### Running on Android Emulator

1. **Start Android Studio** and open the AVD Manager
2. **Launch an Android emulator** (create one if you don't have any)
3. Run the app:

```bash
npm run android
```

Or press `a` in the terminal after running `npm start`.

### Running on iOS Simulator (Mac only)

1. **Open Xcode** and ensure you have a simulator available
2. Run the app:

```bash
npm run ios
```

Or press `i` in the terminal after running `npm start`.

### Running on Physical Device

1. Install the **Expo Go** app from the App Store (iOS) or Play Store (Android)
2. Scan the QR code displayed in the terminal with Expo Go

## Running Tests

Execute the unit tests:

```bash
npm test
```

This runs Jest with the configured test suite including:
- Component tests for ThumbCarousel
- Service tests for authService

## Project Structure

```
TestToolBox/
├── src/
│   ├── components/
│   │   ├── auth/           # Authentication components
│   │   ├── carousel/       # Carousel components
│   │   ├── common/         # Reusable UI components
│   │   ├── layout/         # Layout components
│   │   └── video/          # Video player components
│   ├── screens/            # App screens
│   ├── services/
│   │   ├── api/            # API communication
│   │   └── token/          # Token management
│   ├── store/              # Redux store
│   │   └── slices/         # Redux slices
│   ├── hooks/              # Custom React hooks
│   ├── utils/              # Utilities and constants
│   └── __tests__/          # Test files
├── App.js                  # Main app component
├── index.js                # Entry point
├── package.json
└── README.md
```

## API Integration

The app connects to the Toolbox API:

- **Base URL**: `https://echo-serv.tbxnet.com`
- **Authentication**: POST `/v1/mobile/auth` with `{ "sub": "ToolboxMobile Test" }`
- **Data Fetching**: GET `/v1/mobile/data` with Bearer token

### API Documentation

Full API documentation: https://echo-serv.tbxnet.com/explorer/#/Mobile

## Technologies Used

- **React Native** - Mobile framework
- **Expo SDK 54** - Development platform
- **Redux Toolkit** - State management
- **expo-image** - Optimized image loading
- **expo-video** - Video playback
- **expo-linear-gradient** - Gradient effects
- **expo-secure-store** - Secure token storage
- **Jest** - Testing framework
- **React Native Testing Library** - Component testing

## Architecture

### State Management

- **Redux Toolkit** for global state (authentication, carousels)
- **useState** for local component state (video player controls)

### Design Patterns

- **Container/Presentational Pattern** - Separation of concerns
- **Custom Hooks** - Reusable logic (useAuth, useCarousels, useVideoPlayer)
- **Service Layer** - API abstraction
- **SOLID Principles** - Clean architecture

## Configuration

### Theme

The app uses a dark theme defined in `src/utils/theme.js`:

- **Background**: Dark black (#0A0A0A)
- **Primary**: Purple (#7B5AF5)
- **Gradient**: Purple to blue for buttons

### Constants

API endpoints and configuration are in `src/utils/constants.js`.

### Image Placeholders

The API returns placeholder image URLs. These are replaced at fetch time with gradient placeholders from [placeimg.dev](https://placeimg.dev/) so the UI looks consistent and visually appealing.

## Troubleshooting

### Common Issues

1. **Metro Bundler Issues**
   ```bash
   npx expo start --clear
   ```

2. **iOS Simulator Not Found**
   - Open Xcode and download iOS simulators

3. **Android Emulator Not Detected**
   - Ensure Android Studio is installed and emulator is running
   - Check that ANDROID_HOME environment variable is set

4. **Dependencies Issues**
   ```bash
   rm -rf node_modules
   npm install
   ```

### Token Expiration

The app handles token expiration automatically:
- Tokens are stored securely using expo-secure-store
- Expired tokens trigger re-authentication
- Users are redirected to login screen when session expires

## License

This project is for evaluation purposes.

## Author

Built by **Jaime Arriola** as part of the Toolbox Mobile Technical Assessment.
