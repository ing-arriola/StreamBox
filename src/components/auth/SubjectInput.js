import React from 'react';
import { View, TextInput, StyleSheet, Text } from 'react-native';
import { colors, typography, spacing, borderRadius, components } from '../../utils/theme';
import { AUTH_CONFIG } from '../../utils/constants';

export default function SubjectInput({
  value,
  onChangeText,
  placeholder = AUTH_CONFIG.DEFAULT_SUBJECT,
  label = 'SUBJECT',
  editable = true,
  style,
}) {
  return (
    <View style={[styles.container, style]}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.textSecondary}
          editable={editable}
          autoCapitalize="none"
          autoCorrect={false}
        />
        <View style={styles.iconContainer}>
          <PersonIcon />
        </View>
      </View>
    </View>
  );
}

/**
 * Simple person icon component
 */
function PersonIcon() {
  return (
    <View style={styles.personIcon}>
      {/* Head */}
      <View style={styles.personHead} />
      {/* Body */}
      <View style={styles.personBody} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  label: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.medium,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
    letterSpacing: 1,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.backgroundInput,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    height: components.input.height,
  },
  input: {
    flex: 1,
    paddingHorizontal: components.input.paddingHorizontal,
    fontSize: typography.fontSize.md,
    color: colors.textPrimary,
  },
  iconContainer: {
    paddingRight: components.input.paddingHorizontal,
    justifyContent: 'center',
    alignItems: 'center',
  },
  personIcon: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 24,
    height: 24,
  },
  personHead: {
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: colors.textSecondary,
    marginBottom: 2,
  },
  personBody: {
    width: 16,
    height: 8,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    borderWidth: 1.5,
    borderBottomWidth: 0,
    borderColor: colors.textSecondary,
  },
});
