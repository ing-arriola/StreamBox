import React, { useCallback } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LoginForm from '../components/auth/LoginForm';
import useAuth from '../hooks/useAuth';
import { colors, typography, spacing } from '../utils/theme';

/**
 * Login screen component
 * Matches design with dark background and purple gradient
 */
export default function LoginScreen({ onLoginSuccess }) {
  const insets = useSafeAreaInsets();
  const { login, isLoading, error, clearAuthError } = useAuth();

  const handleLogin = useCallback(async (subject) => {
    try {
      clearAuthError();
      await login(subject);
      onLoginSuccess?.();
    } catch (err) {
      // Error is handled by Redux state
      console.error('Login failed:', err);
    }
  }, [login, clearAuthError, onLoginSuccess]);

  return (
    <View style={styles.container}>
      {/* Background Gradient */}
      <LinearGradient
        colors={['transparent', 'rgba(123, 90, 245, 0.15)', 'rgba(123, 90, 245, 0.3)']}
        style={styles.backgroundGradient}
        locations={[0, 0.6, 1]}
      />
      
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <View style={[styles.content, { paddingTop: insets.top + spacing.huge }]}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.welcomeText}>Welcome Back</Text>
            <Text style={styles.subtitleText}>Sign in to continue viewing</Text>
          </View>
          
          {/* Login Form */}
          <View style={[styles.formContainer, { paddingBottom: insets.bottom + spacing.xl }]}>
            <LoginForm
              onSubmit={handleLogin}
              isLoading={isLoading}
              error={error}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundDark,
  },
  backgroundGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '60%',
  },
  keyboardView: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
  },
  header: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: typography.fontSize.xxxl,
    fontWeight: typography.fontWeight.bold,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  subtitleText: {
    fontSize: typography.fontSize.lg,
    color: colors.textSecondary,
  },
  formContainer: {
    paddingTop: spacing.xl,
  },
});
