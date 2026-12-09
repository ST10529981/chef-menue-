import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { COLORS, RADIUS } from '../constants/theme';

// type: 'success' | 'error'
export default function FeedbackBanner({ message, type }) {
  if (!message) return null;
  const isError = type === 'error';
  return (
    <Text
      accessibilityLiveRegion="polite"
      style={[
        styles.banner,
        { backgroundColor: isError ? COLORS.dangerSoft : COLORS.successSoft, color: isError ? COLORS.danger : COLORS.green },
      ]}
    >
      {message}
    </Text>
  );
}

const styles = StyleSheet.create({
  banner: { padding: 12, borderRadius: RADIUS.sm, fontWeight: '600', marginBottom: 12, overflow: 'hidden' },
});
