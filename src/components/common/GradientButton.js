import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, typography, spacing, borderRadius, gradients, components } from '../../utils/theme';

export default function GradientButton({
  onPress,
  title,
  isLoading = false,
  disabled = false,
  showArrow = true,
  style,
  textStyle,
  gradientColors = gradients.primary,
}) {
  const isDisabled = disabled || isLoading;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.8}
      style={[styles.touchable, style]}
    >
      <LinearGradient
        colors={isDisabled ? [colors.border, colors.border] : gradientColors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.gradient}
      >
        {isLoading ? (
          <ActivityIndicator size="small" color={colors.textPrimary} />
        ) : (
          <View style={styles.content}>
            <Text style={[styles.title, textStyle]}>{title}</Text>
            {showArrow && <Text style={styles.arrow}>→</Text>}
          </View>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  touchable: {
    width: '100%',
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
  },
  gradient: {
    height: components.button.height,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: components.button.paddingHorizontal,
    borderRadius: borderRadius.xl,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.textPrimary,
  },
  arrow: {
    fontSize: typography.fontSize.xl,
    color: colors.textPrimary,
    marginLeft: spacing.sm,
  },
});
