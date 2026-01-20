import React, { useState } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import SubjectInput from './SubjectInput';
import GradientButton from '../common/GradientButton';
import { colors, typography, spacing } from '../../utils/theme';
import { AUTH_CONFIG } from '../../utils/constants';

export default function LoginForm({
  onSubmit,
  isLoading = false,
  error,
  style,
}) {
  const [subject, setSubject] = useState(AUTH_CONFIG.DEFAULT_SUBJECT);

  const handleSubmit = () => {
    const trimmed = subject.trim();
    if (!trimmed) return;
    onSubmit(trimmed);
  };

  return (
    <View style={[styles.container, style]}>
      <SubjectInput
        value={subject}
        onChangeText={setSubject}
        editable={!isLoading}
      />
      
      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}
      
      <GradientButton
        title="Enter Studio"
        onPress={handleSubmit}
        isLoading={isLoading}
        disabled={!subject.trim()}
        showArrow={true}
        style={styles.button}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  errorContainer: {
    marginTop: spacing.md,
    padding: spacing.md,
    backgroundColor: 'rgba(255, 82, 82, 0.1)',
    borderRadius: 8,
  },
  errorText: {
    fontSize: typography.fontSize.sm,
    color: colors.error,
    textAlign: 'center',
  },
  button: {
    marginTop: spacing.xl,
  },
});
