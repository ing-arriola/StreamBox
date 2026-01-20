import React from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../../utils/theme';

export default function SafeAreaWrapper({
  children,
  style,
  edges = ['top', 'bottom', 'left', 'right'],
  backgroundColor = colors.background,
}) {
  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor }, style]}
      edges={edges}
    >
      {children}
    </SafeAreaView>
  );
}

/**
 * Hook to get safe area insets
 * Re-exported for convenience
 */
export { useSafeAreaInsets };

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
