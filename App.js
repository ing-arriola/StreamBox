import React, { useState, useEffect, useCallback } from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import { Provider } from 'react-redux';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import store from './src/store';
import SplashScreen from './src/screens/SplashScreen';
import LoginScreen from './src/screens/LoginScreen';
import HomeScreen from './src/screens/HomeScreen';
import ErrorBoundary from './src/components/common/ErrorBoundary';
import { useAppSelector, useAppDispatch } from './src/store/hooks';
import { checkAuth, selectIsAuthenticated } from './src/store/slices/authSlice';
import { colors } from './src/utils/theme';

/**
 * App navigation states
 */
const SCREENS = {
  SPLASH: 'splash',
  LOGIN: 'login',
  HOME: 'home',
};

/**
 * Main App Navigator component
 * Handles navigation between screens based on auth state
 */
function AppNavigator() {
  const dispatch = useAppDispatch();
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const [currentScreen, setCurrentScreen] = useState(SCREENS.SPLASH);
  const [isInitialized, setIsInitialized] = useState(false);

  // Check auth state on mount
  useEffect(() => {
    const initializeApp = async () => {
      try {
        await dispatch(checkAuth()).unwrap();
      } catch (error) {
        console.log('Auth check failed:', error);
      } finally {
        setIsInitialized(true);
      }
    };

    initializeApp();
  }, [dispatch]);

  // Handle splash screen finish
  const handleSplashFinish = useCallback(() => {
    if (isInitialized) {
      setCurrentScreen(isAuthenticated ? SCREENS.HOME : SCREENS.LOGIN);
    }
  }, [isInitialized, isAuthenticated]);

  // Navigate after initialization
  useEffect(() => {
    if (isInitialized && currentScreen === SCREENS.SPLASH) {
      // Small delay to allow splash animation
      const timer = setTimeout(() => {
        setCurrentScreen(isAuthenticated ? SCREENS.HOME : SCREENS.LOGIN);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isInitialized, isAuthenticated, currentScreen]);

  // React to auth state changes after init
  useEffect(() => {
    if (!isInitialized) return;
    if (isAuthenticated && currentScreen === SCREENS.LOGIN) {
      setCurrentScreen(SCREENS.HOME);
    }
    if (!isAuthenticated && currentScreen === SCREENS.HOME) {
      setCurrentScreen(SCREENS.LOGIN);
    }
  }, [isInitialized, isAuthenticated, currentScreen]);

  // Navigate to home after successful login
  const handleLoginSuccess = useCallback(() => {
    setCurrentScreen(SCREENS.HOME);
  }, []);

  // Render current screen
  const renderScreen = () => {
    switch (currentScreen) {
      case SCREENS.SPLASH:
        return <SplashScreen onFinish={handleSplashFinish} />;
      case SCREENS.LOGIN:
        return <LoginScreen onLoginSuccess={handleLoginSuccess} />;
      case SCREENS.HOME:
        return <HomeScreen />;
      default:
        return <SplashScreen onFinish={handleSplashFinish} />;
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={colors.backgroundDark}
        translucent
      />
      {renderScreen()}
    </View>
  );
}

/**
 * Root App component
 * Wraps everything with providers
 */
export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <ErrorBoundary>
          <AppNavigator />
        </ErrorBoundary>
      </SafeAreaProvider>
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundDark,
  },
});
